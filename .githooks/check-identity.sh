#!/bin/sh
# Only allowed identities may sign the commits and annotated tags of this
# public repository. Anything not listed below fails, and so does any git error.
# Used by the hooks in .githooks/ and by .github/workflows/identity.yml.
#
#   check-identity.sh staged          pre-commit: identity + staged files
#   check-identity.sh msg <file>      commit-msg: the message being written
#   check-identity.sh range <revs>    commits in <revs> (rev-list arguments)
#   check-identity.sh tag <object>    one annotated tag
#   check-identity.sh tags            every tag in the repository
#
# It can also look for one private address inside files and messages. That
# address is never written here: it is read from the local, unversioned
# setting "git config identity.personalEmail".

set -u
export GIT_NO_REPLACE_OBJECTS=1

public_email=dev@mainshai.com
authors="$public_email"
# Commits edited or merged on github.com are committed by GitHub itself.
committers="$public_email noreply@github.com"
taggers="$public_email"

fail=0

say() { printf '%s\n' "$*" >&2; }

flag() {
  say "identity check: $*"
  fail=1
}

lower() { printf '%s' "$1" | tr '[:upper:]' '[:lower:]'; }

personal=$(git config --get identity.personalEmail)
rc=$?
if [ "$rc" -gt 1 ]; then
  say "identity check: could not read identity.personalEmail"
  exit 1
fi
personal=$(lower "$personal")
# Without the address there is nothing to search for, so the check refuses to
# run. Only CI, where the address is not available, sets IDENTITY_ONLY=1.
if [ -z "$personal" ] && [ "${IDENTITY_ONLY:-0}" != 1 ]; then
  say "identity check: set the private address first (it stays on this computer):"
  say "  git config identity.personalEmail <private address>"
  exit 1
fi

contains_personal() {
  [ -n "$personal" ] || return 1
  case "$(lower "$1")" in
    *"$personal"*) return 0 ;;
  esac
  return 1
}

check_ident() {
  # $1 = what, $2 = e-mail, $3 = allowed list (space separated)
  email=$(lower "$2")
  for a in $3; do
    [ "$email" = "$a" ] && return
  done
  # The address is not printed: CI logs are public.
  flag "the e-mail of the $1 is not allowed; use $public_email"
}

ident_email() {
  # "Name <email> 123 +0100" -> email
  printf '%s\n' "$1" | sed -n 's/^.*<\([^<>]*\)>.*$/\1/p'
}

search_files() {
  # $1 = description, rest = git grep arguments before the paths
  [ -n "$personal" ] || return 0
  what=$1
  shift
  hits=$(git grep -a -i -l -F -e "$personal" "$@" -- . 2>/dev/null)
  grep_rc=$?
  # git grep exits 1 when nothing matches and 2 or more on errors.
  if [ "$grep_rc" -gt 1 ]; then
    flag "could not search $what"
  elif [ -n "$hits" ]; then
    flag "$what contain the private address:"
    printf '%s\n' "$hits" | sed 's/^/  /' >&2
  fi
}

check_commit() {
  sha=$1
  if ! ae=$(git log -1 --format=%ae "$sha") || ! ce=$(git log -1 --format=%ce "$sha") ||
    ! body=$(git log -1 --format='%an%n%cn%n%B' "$sha"); then
    flag "could not read commit $sha"
    return
  fi
  check_ident "author of $sha" "$ae" "$authors"
  check_ident "committer of $sha" "$ce" "$committers"
  if contains_personal "$body"; then
    flag "the message or names of $sha contain the private address"
  fi
  search_files "files in $sha" "$sha"
}

check_range() {
  if ! shas=$(git rev-list "$@"); then
    flag "git rev-list failed: $*"
    return
  fi
  for one in $shas; do
    check_commit "$one"
  done
}

check_tag() {
  # Follows tags that point to other tags.
  object=$1
  while :; do
    if ! type=$(git cat-file -t "$object"); then
      flag "could not read the object $object"
      return
    fi
    [ "$type" = tag ] || return 0
    if ! raw=$(git cat-file tag "$object"); then
      flag "could not read the tag $object"
      return
    fi
    tagger=$(printf '%s\n' "$raw" | sed -n '/^$/q; s/^tagger //p')
    check_ident "tagger of $object" "$(ident_email "$tagger")" "$taggers"
    if contains_personal "$raw"; then
      flag "the tag $object contains the private address"
    fi
    object=$(printf '%s\n' "$raw" | sed -n '/^$/q; s/^object //p')
  done
}

check_tags() {
  if ! tags=$(git for-each-ref --format='%(objectname)' refs/tags); then
    flag "could not list the tags"
    return
  fi
  for one in $tags; do
    check_tag "$one"
  done
}

mode=${1:-}
[ "$#" -gt 0 ] && shift
case "$mode:$#" in
  staged:0)
    if ! author=$(git var GIT_AUTHOR_IDENT) || ! committer=$(git var GIT_COMMITTER_IDENT); then
      flag "could not read the identity"
    else
      check_ident "author" "$(ident_email "$author")" "$authors"
      check_ident "committer" "$(ident_email "$committer")" "$committers"
    fi
    search_files "staged files" --cached
    ;;
  msg:1)
    if ! message=$(cat "$1"); then
      flag "could not read the message"
    elif contains_personal "$message"; then
      flag "the commit message contains the private address"
    fi
    ;;
  range:[1-9]*) check_range "$@" ;;
  tag:1) check_tag "$1" ;;
  tags:0) check_tags ;;
  *)
    say "usage: $0 staged | msg <file> | range <revs> | tag <object> | tags"
    exit 2
    ;;
esac

if [ "$fail" -ne 0 ]; then
  say "Fix: git config user.email $public_email (in this repo), then rewrite the commits or tags."
  exit 1
fi

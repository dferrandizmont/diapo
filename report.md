# docs: migrate funding links in the public README and website

## Cambios

- `README.md`, `README.es.md`, `README.ca.md`: sustituido el badge en su misma posición por el badge Buy Me a Coffee del formato de referencia. Los textos visibles del escudo usan los valores localizados de `i18n.json`; se conserva el texto alternativo fijado por la plantilla. Actualizada también la mención explicativa de Android/navegador en cada idioma.
- `web/templates/base/required_footer.html.j2`: actualizado el destino del enlace de café a la URL BMC indicada. Se conserva la condición de sitio gratuito y el texto traducido del pie.
- No existe `.github/FUNDING.yml` en este repo.

## Coincidencias restantes en la auditoría

Clasificación de cada coincidencia de la auditoría solicitada, repetida después de los cambios:

### FASE 2 (código y contenido de la app)

- `android/app/src/main/kotlin/io/github/dferrandizmont/carrete/MainActivity.kt`: 45, 100, 104, 107, 133.
- `ios/Runner/SystemChannel.swift`: 5.
- `lib/l10n/app_ca.arb`: 575–577.
- `lib/l10n/app_en.arb`: 575–577.
- `lib/l10n/app_es.arb`: 1208–1218.
- `lib/l10n/app_localizations.dart`: 1584, 1588, 1590, 1593–1594, 1596, 1600.
- `lib/l10n/app_localizations_ca.dart`: 941, 944, 947.
- `lib/l10n/app_localizations_en.dart`: 936, 939, 942.
- `lib/l10n/app_localizations_es.dart`: 941, 944, 947.
- `lib/platform/external_links.dart`: 5, 10, 32–33, 40.
- `lib/screens/settings/settings_screen.dart`: 212–215, 238–239, 243, 245.
- `docs/readme/es/04-disposable.png`: coincidencia en contenido binario (sin número de línea); se conserva como recurso de imagen/datos.

### TEST NEGATIVO

- `test/platform/external_links_test.dart`: 24, 32, 34, 42, 48, 53, 65, 79–80, 83.
- `test/screens/settings_screen_test.dart`: 27, 33–34, 677–678, 686, 692, 708, 718.

### LEGAL/HISTÓRICO

- `CHANGELOG.md`: 38 (entrada publicada).
- `docs/ios/port-plan.md`: 116 (plan histórico).
- `fastlane/metadata/android/ca/changelogs/8.txt`: 1.
- `fastlane/metadata/android/en-US/changelogs/8.txt`: 1.
- `fastlane/metadata/android/es-ES/changelogs/8.txt`: 1.

### TERCERO

- Ninguna coincidencia.

## Diferencias con el gemelo

No comparado: las instrucciones del worktree limitan el trabajo a este repo e impiden acceder a otros repos. No se sincronizó ningún gemelo.

## Comprobaciones

- Auditoría inicial y final con la búsqueda solicitada: ejecutadas. Las coincidencias restantes son las clasificadas arriba.
- `git diff --check`: correcto.
- `git diff --stat`: 4 archivos de producto cambiados, 7 inserciones y 7 eliminaciones (antes de añadir este informe).
- `python C:/Users/dferr/wt-bmc-agents/skills/readme-app/scripts/check_readme.py <ruta del repo>`: `OK`.
- Búsqueda en `README.md`, `README.es.md`, `README.ca.md` y `web`: ninguna referencia ni enlace antiguo; la URL `https://buymeacoffee.com/danielmf.dev` aparece en los tres README y en el pie web.
- No se ejecutaron tests, analyze ni builds; el cambio no toca código de app.

## Dudas

- Ninguna.

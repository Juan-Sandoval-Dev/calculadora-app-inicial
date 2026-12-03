# Laboratorio de compilación y distribución de apps

**Programación de Aplicaciones Móviles · Calculadora PAM · 3 de diciembre de 2026**

## Proyecto y configuración

El proyecto utilizado fue `Escritorio > Proyectos Universidad > PAM > calculadora-app-inicial`. La rama `practica/sandoval-nunez-juan-carlos` estaba limpia al iniciar. La calculadora conserva Expo Router, incorpora un teclado adaptable con etiquetas para lectores de pantalla y muestra la operación, el resultado parcial y el resultado final. Admite decimales, cambio de signo, borrado, encadenamiento de operaciones y recuperación tras una división entre cero.

| Campo | Valor |
| --- | --- |
| Nombre visible | Calculadora PAM |
| Cuenta EAS | `sandoval_juan` |
| Slug | `calculadora-pam-juan-sandoval` |
| Versión visible | `1.0.0` |
| `android.package` | `com.juansandovaldev.calculadorapam` |
| `ios.bundleIdentifier` | `com.juansandovaldev.calculadorapam` |
| `extra.eas.projectId` | `0963b27e-a3db-4d52-a811-8293099161f7` |

La configuración conserva el esquema, los iconos, la pantalla de inicio y los plugins preexistentes. EAS vinculó la app con la cuenta personal y generó la primera clave de firma Android administrada por Expo. La cuenta Free tenía 15 compilaciones Android disponibles antes de comenzar. [Proyecto EAS](https://expo.dev/accounts/sandoval_juan/projects/calculadora-pam-juan-sandoval).

## Migración y comprobaciones

El proyecto inicial tenía `expo ~57.0.24`. La guía pide SDK 58, así que primero se validó la migración en una copia aislada. El proyecto final usa `expo 58.1.1` (SDK 58), React Native `0.88.1`, React `19.3.0` y Node.js `22.23.5`. La única dependencia directa añadida fue `expo-system-ui`, que habilita el tema automático en Android. [Guía oficial de migración a SDK 58](https://expo.dev/blog/how-to-upgrade-to-sdk-58).

| Comprobación | Resultado |
| --- | --- |
| `npx expo install --check` | Dependencias alineadas |
| `npx expo-doctor@latest` | 20 de 20 comprobaciones aprobadas |
| `npm run typecheck` | Aprobado |
| `npm run test:grade` | 20 de 20 pruebas aprobadas |
| ESLint con la configuración de Expo 58 | 0 advertencias, ejecutado en un entorno aislado |
| Exportación Android | Metro produjo el bundle Hermes |
| Generación nativa Android | `expo prebuild` completado en la copia aislada |
| Expo Go 58.0.6 en Pixel 7 virtual | `12.5 × 4 = 50` en ambos temas · [claro](evidencias-laboratorio/Prueba-Expo-Go-SDK58.png) · [oscuro](evidencias-laboratorio/Prueba-tema-oscuro-SDK58.png) |

Además, una prueba de interacción verificó la operación decimal, el mensaje de división por cero y la recuperación con el teclado. Expo Go se usó para probar la app con el servidor de desarrollo.

Los builds se solicitaron con la primera implementación del desplazamiento de la pantalla. La rama de entrega usa `FlatList` para cumplir la verificación local del repositorio. Se repitieron las pruebas de interacción con el ajuste y se conservaron las 19 teclas y las operaciones.

## Perfiles y checkpoints de las páginas 3 y 4

| Perfil | Distribución | Formato | Uso |
| --- | --- | --- | --- |
| `preview` | `internal` | `.apk` | Instalación directa en el Android de un compañero |
| `production` | `store` | `.aab` | Paquete para una futura carga en Google Play |

El `eas.json` usa `cli.appVersionSource: remote`. El perfil `production` usa `autoIncrement: true`, así que Expo incrementa el `versionCode` del build Android. La versión visible sigue siendo `1.0.0`. [Versiones de compilación en Expo](https://docs.expo.dev/build-reference/app-versions/).

## Estado de los builds en Expo

Las comprobaciones locales están completas. La instalación física del APK queda pendiente hasta verificar el artefacto y probarlo en Android.

| Perfil | Estado consultado | Versión | `versionCode` | Ficha |
| --- | --- | --- | --- | --- |
| preview | IN_QUEUE | 1.0.0 | 1 | [Ficha de Expo](https://expo.dev/accounts/sandoval_juan/projects/calculadora-pam-juan-sandoval/builds/0b312633-8720-4310-b28b-c45a2d910f69) |
| production | IN_QUEUE | 1.0.0 | 2 | [Ficha de Expo](https://expo.dev/accounts/sandoval_juan/projects/calculadora-pam-juan-sandoval/builds/5293e62f-3f78-4805-8a65-d0dd4537afbb) |

## Respuestas a las preguntas 27–31 de la página 7

27. `preview` usa `distribution: internal` y `android.buildType: apk`. `production` usa `distribution: store`, `android.buildType: app-bundle` y `autoIncrement: true`.
28. El identificador se declara en `expo.android.package` de `app.json`. Android usa ese valor para reconocer la app. Las actualizaciones requieren el mismo identificador y una firma compatible. Si se utiliza Play App Signing, Google Play firma los APK de distribución y el desarrollador firma el AAB con la clave de carga.
29. La operación elegida para el segundo teléfono es `12.5 × 4 = 50`. La prueba cruzada sigue pendiente. La comprobación consiste en abrir la app instalada desde su icono con Metro cerrado y Expo Go fuera del flujo.
30. La calculadora resuelve las operaciones en el teléfono. Su función principal prescinde de API externa, mapas, ubicación, claves públicas y servidor local.
31. Una compilación iOS produce una IPA firmada para su canal. Su distribución por App Store requiere membresía y permisos de Apple, carga y procesamiento en App Store Connect, ficha y revisión. La primera beta externa en TestFlight pasa por revisión beta. [TestFlight](https://developer.apple.com/testflight/) · [Distribución y revisión en Apple](https://developer.apple.com/documentation/xcode/distributing-your-app-for-beta-testing-and-releases).

Con una cuenta Expo Free se puede compartir el APK directamente y preparar el AAB. Google Play recibe el AAB y genera los APK adecuados para los dispositivos. Publicar exige una cuenta de desarrollador y cumplir sus requisitos. Las cuentas personales de Play Console creadas después del 13 de noviembre de 2023 requieren una prueba cerrada con al menos 12 personas inscritas continuamente durante 14 días antes de solicitar acceso a producción. Para TestFlight y App Store se requiere una membresía Apple Developer Program activa. [Requisitos de pruebas de Google Play](https://support.google.com/googleplay/android-developer/answer/14151465?hl=es) · [Membresía de Apple](https://developer.apple.com/programs/whats-included/).

## Prueba cruzada en Android

- [ ] Con permiso del dueño del teléfono, abrir el enlace del APK `preview` y comprobar que el archivo termina en `.apk`.
- [ ] Descargarlo. Si Android pide autorización para instalar desde el navegador o gestor de archivos, el dueño del teléfono decide si concede el permiso y lo revoca después.
- [ ] Instalar **Calculadora PAM**. Cerrar Metro en la computadora y abrir la app desde su icono en Android.
- [ ] Pulsar `C`, `1`, `2`, `.`, `5`, `×`, `4`, `=`. Comprobar que el resultado es `50`.
- [ ] Grabar o capturar la secuencia y su resultado en ese teléfono. Guardar también una captura de cada ficha de Expo con plataforma, perfil y estado del build.

La instalación en el teléfono del compañero y su evidencia siguen pendientes. Esta prueba requiere un segundo teléfono y el permiso de su dueño.

# ADR-36 · La caja funciona como la caja actual y es una sola para tres países

**Estado:** propuesta del 17-12-2026, a partir del registro «Decisiones de negocio de la caja» (194 preguntas: 179 decididas y 15 abiertas al 17-12-2026; las abiertas son Q-44, Q-63 y 13 de Perú y España). [PENDIENTE DE CONFIRMAR] la aceptación del responsable del producto en la PR. Este ADR no acredita implementación ni aceptación de negocio.

**Decisión:**

- **El criterio por defecto es la caja actual.** En Chile, el POS nuevo hace lo que hace hoy la caja Mountain, salvo donde el registro diga otra cosa. Una mejora entra sólo si calza con lo ya decidido.
- **Una sola caja para Chile, Perú y España.** Lo que depende del país es un parámetro por país, con Chile primero: impuesto, redondeo del efectivo, denominaciones, documento de identidad, cliente genérico, clases de empleado, verificación de cheques y umbral de boleta (Q-66).
- **Cada parámetro vive en su nivel:** país, sucursal o caja (Q-66).
- **El registro manda sobre la documentación.** Ante una contradicción entre el registro y pos-platform o pos-docs, se corrigen el repositorio y la documentación. El código legado sirve de evidencia de lo que existe hoy.
- **El ERP sigue por definir** y se integra detrás de su puerto.

## Qué resuelve

La documentación acumulaba mejoras propuestas (supervisor, cierre ciego, bandejas de conciliación, aprobaciones con segunda credencial) que nadie había pedido y que no existen en la tienda. Cada una abría preguntas nuevas y retrasaba el desarrollo. Este ADR fija el criterio para que una respuesta se pueda verificar contra algo concreto: la caja de hoy. <!-- termino-retirado: permitido -->

## Consecuencias

- Las preguntas que la caja actual ya contesta se responden con «como hoy» y la cita del comportamiento (pantalla, regla o endpoint del legacy).
- Una diferencia con la caja actual se escribe explícitamente en la página [Qué cambia respecto de la caja actual](../caja-que-cambia.md).
- Los valores por país distintos de Chile quedan abiertos hasta que Perú y España los definan (13 preguntas abiertas).
- Las preguntas del portal se importan desde pos-platform con los ID del registro; las que sólo existían en el repositorio pasan al prefijo `PP-`.

## Cómo revertir

Un cambio de criterio se registra primero como decisión en el registro, y después en un ADR que reemplace a este. No se cambia el criterio en un documento suelto.

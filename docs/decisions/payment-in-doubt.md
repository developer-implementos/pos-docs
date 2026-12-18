# ADR-38 · Cobro en duda sin bandeja de pagos por conciliar

**Estado:** propuesta del 17-12-2026, a partir de las decisiones Q-09, N-46, Q-76, Q-92 y Q-14 del registro. Enmienda el [ADR-31](register-tenure.md) en lo que exige autorizar el cierre de un turno con un cobro pendiente. [PENDIENTE DE CONFIRMAR] la aceptación del responsable del producto en la PR. Este ADR no acredita implementación.

**Decisión:**

- **Un cobro cuyo resultado no se sabe se resuelve en el mostrador** (Q-09, N-46):
  - La caja espera la respuesta del terminal hasta un máximo y después consulta el resultado al terminal o al proveedor.
  - **Nunca vuelve a cobrar sola.**
  - Si se aprobó, la venta sigue. Si se rechazó o sigue sin saberse, **cuenta como no pagado** y el cajero cobra con otro medio.
  - No hay pasos extra ni estado «no confirmado» que marcar.
  - La caja no queda bloqueada.
- **El intento queda anotado** en la venta y en el informe del cierre.
- **No existe una bandeja de pagos por conciliar** en la caja. Nadie la revisaba ni la limpiaba, así que no aportaba control.
- **Si después aparece un cobro doble,** se resuelve como hoy: Tesorería, con el proveedor y en el ERP (Q-92).
- **Un cobro en duda no impide cerrar el turno** (Q-14).
- **Otros efectos con resultado desconocido,** que no son pagos (Q-76):
  - Un documento tributario sin respuesta se reintenta con la misma identidad y se consulta su estado.
  - Si se rechaza por datos, el cajero lo corrige con motivo o lo resuelve Soporte.
  - Los problemas técnicos los resuelve Soporte, es decir, el Administrador.

## Qué resuelve

La propuesta llevaba los pagos inciertos a una bandeja, para que un supervisor los conciliara. Eso agregaba un rol que no existe (ADR-37) y una cola sin dueño. La regla que importa se mantiene: un pago con resultado desconocido nunca se reintenta automáticamente; se consulta. <!-- termino-retirado: permitido -->

## Consecuencias

- La «Bandeja de efectos sin resolver» ya implementada (F02-04, TASK-364) **se apaga con su feature flag** en el piloto (decisión del 17-12-2026, [TASK-1472](https://github.com/developer-implementos/pos-platform/issues/1472)). No se borra: se enciende si algún día se necesita. Los documentos tributarios sin respuesta se recuperan con su misma identidad y los casos técnicos los atiende Soporte (Q-76).
- La verificación de transferencias no pasa por una bandeja. La transferencia queda aprobada al registrarla, como hoy, y Tesorería la confirma por su vía (Q-82). En el cierre se marca pago por pago (N-25).
- El informe de cierre muestra los intentos en duda, para que Tesorería los cruce con el adquirente.

## Cómo revertir

Si Tesorería pide revisar los cobros en duda dentro del POS, se registra la decisión y se agrega un reporte de sólo lectura. No se agrega un paso al cajero.

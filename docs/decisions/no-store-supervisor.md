# ADR-37 · Tres perfiles y sin supervisor en la tienda

**Estado:** propuesta del 17-12-2026, a partir de las decisiones Q-57, Q-107, N-26, Q-14 y Q-16 del registro. Enmienda el [ADR-31](register-tenure.md) (caja retenida, testigo, `shift.close.approve`), el [ADR-32](support-access.md), el [ADR-33](operations-console.md), el [ADR-24](email-sign-in.md), el [ADR-29](password-recovery.md) y el [ADR-30](workstation-session.md) en lo que suponen un supervisor. [PENDIENTE DE CONFIRMAR] la aceptación del responsable del producto en la PR. Este ADR no acredita implementación.

**Decisión:**

- **En la tienda no hay supervisor, ni como cargo ni como permiso** (Q-57).
- **Hay tres perfiles:**
  - **Cajero:** en la tienda. Todos los cajeros tienen los mismos permisos.
  - **Bodeguero:** sólo emite NC al recibir productos; no tiene caja.
  - **Administrador:** usuario externo a la tienda, de soporte. Administra a distancia cajas, usuarios, perfiles y parámetros (Q-107).
- **Las excepciones las hace el propio cajero, con motivo obligatorio, y nunca lo bloquean.** Quedan registradas y Tesorería las revisa después en el ERP y en los reportes, como hoy.
- **La única aprobación previa es la NC sobre el tope** (Q-16): en Chile, $1.000.000 por NC y un tope por motivo. Sobre el tope, la NC queda pendiente hasta que Finanzas o Cobranzas la aprueben a distancia, y la caja no se traba.
- **Cierre de turno** (N-26, Q-14):
  - Cada cajero cierra su turno. Como hoy, el mismo cajero puede continuarlo en otro equipo, pero nadie toma el turno de otra persona.
  - Un turno abandonado lo cierra otro cajero de la sucursal, con motivo, o el Administrador a distancia. Sin testigo.
  - El cierre se registra y la caja queda libre. La diferencia va al ERP en asientos separados (Q-93), con motivo si supera la tolerancia. No hay caja retenida ni cierre que espere aprobación.
  - Un cierre no se reabre: se corrige con un movimiento registrado.
- **Las clases de empleado del ERP** se traducen a perfiles como hoy (`EmpleadosSyncService`):
  - CAJERO y VENDEDOR MESON → Cajero.
  - BODEGUERO, ASISTENTE DE BODEGA y ENCARGADO DE BODE → Bodeguero.
  - En otros países, la tabla es un parámetro por país.

## Qué resuelve

La propuesta suponía un supervisor que autorizaba descuentos, retiros, cierres con diferencia y pagos inciertos. Ese rol no existe en las tiendas, y una aprobación que nadie puede dar deja al cajero bloqueado frente al cliente. La caja actual tiene perfiles sembrados, pero el control real lo hace Tesorería después, en el ERP.

## Consecuencias

- **Permisos:** se siguen aplicando en el servidor a cada acción (Q-05). Lo que desaparece es la segunda credencial.
- **Lo que ya existe en pos-platform y depende del supervisor no se borra: se apaga** con su feature flag, por si algún día se necesita, y lo que corresponda se reasigna al Administrador. Cada cambio va en su propia issue. Por ejemplo:
  - el perfil o semilla `supervisor`;
  - el cierre con testigo;
  - la caja retenida y `shift.close.approve`;
  - el descuento manual con segunda credencial, que además contradice Q-12;
  - los expedientes «de dos supervisores».

  Cada una tiene su issue: [TASK-1463](https://github.com/developer-implementos/pos-platform/issues/1463) a [TASK-1466](https://github.com/developer-implementos/pos-platform/issues/1466), [TASK-1468](https://github.com/developer-implementos/pos-platform/issues/1468) y [TASK-1470](https://github.com/developer-implementos/pos-platform/issues/1470) a [TASK-1472](https://github.com/developer-implementos/pos-platform/issues/1472). Este ADR no acredita que esas funciones ya estén apagadas.
- **Diagramas C4 y deck:** se quita la persona «Supervisor de sucursal».

## Cómo revertir

Si negocio crea un cargo con facultades propias, se registra como decisión nueva en el registro, se agrega un perfil con permisos explícitos y se encienden las funciones apagadas que correspondan. El modelo de permisos por acción ya lo admite sin cambiar la arquitectura.

# 02 · Módulos y funcionalidades

Prioridades: **MVP** (Fase 1) · **v1** (Fase 2–3) · **Futuro** (Fase 4+).

---

## 1. 👤 Pacientes — MVP

- Ficha: nombres, apellidos, **cédula** (validación de dígito verificador), pasaporte para extranjeros, fecha de nacimiento, sexo, teléfono(s) 809/829/849, WhatsApp, email, dirección (provincia → municipio → sector).
- **Menores de edad** vinculados a tutor/responsable.
- **ARS** y número de afiliado (uno o varios seguros).
- **Alertas médicas** visibles en toda la app: alergias (penicilina, látex, anestesia), hipertensión, diabetes, embarazo, anticoagulantes, cardiopatías.
- Foto del paciente, etiquetas, cómo nos conoció (referido, Instagram…).
- Búsqueda rápida por nombre, cédula o teléfono. Detección de duplicados.
- Fusión de expedientes duplicados (v1).

## 2. 📅 Agenda — MVP

- Vista día / semana / mes, por **doctor** y por **sillón/unidad**.
- Duración según procedimiento; arrastrar y soltar para reprogramar.
- Estados: `agendada → confirmada → en sala de espera → en atención → completada` / `no asistió` / `cancelada`.
- Bloqueos (vacaciones, almuerzo, congresos), horarios por doctor y sucursal.
- Lista de espera y citas recurrentes (ortodoncia mensual).
- Prevención de dobles reservas.
- (v1) Sincronización con Google Calendar.

## 3. 🦷 Odontograma — MVP

- Notación **FDI** (11–48 permanentes, 51–85 temporales), dentición mixta.
- Estados por **pieza** y por **cara** (oclusal, mesial, distal, vestibular, lingual/palatino): caries, obturación, corona, endodoncia, ausente, implante, puente, sellante, fractura, extracción indicada, etc.
- Distinción **hallazgo existente** vs. **tratamiento planificado** vs. **realizado** (colores estándar: rojo/azul).
- **Histórico**: ver el odontograma en cualquier fecha.
- (v1) Periodontograma: profundidad de sondaje, sangrado, movilidad, furca.

## 4. 📋 Historia clínica — MVP

- Anamnesis / cuestionario de salud configurable.
- Notas de evolución por visita (formato SOAP opcional), plantillas de notas.
- Diagnósticos (catálogo CIE-10 capítulo K00–K14).
- Recetas imprimibles (con datos del doctor y exequátur).
- **Consentimientos informados** con firma digital en tablet (PDF firmado).
- Registro inmutable: las notas firmadas no se editan, solo se agregan enmiendas.

## 5. 💰 Presupuestos y planes de tratamiento — MVP

- Catálogo de procedimientos con precios (lista privada y por ARS). Códigos propios + mapeo a códigos de ARS.
- Plan por **fases** (urgencia, básica, rehabilitación, estética).
- Varias alternativas de presupuesto para el mismo paciente.
- Cálculo de **cobertura ARS** vs. **diferencia a pagar** por el paciente.
- Aprobación con firma; conversión a tratamientos en el odontograma.
- PDF con logo del consultorio, enviar por WhatsApp/email.

## 6. 💵 Caja, cobros y cuentas por cobrar — MVP

- Pagos: efectivo, tarjeta, transferencia, cheque; pagos **parciales / abonos** y financiamiento en cuotas.
- Estado de cuenta del paciente, saldo a favor.
- Recibos de pago (no fiscales) en el MVP.
- **Cierre de caja** diario por usuario.
- Comisiones por doctor (porcentaje o monto fijo por procedimiento) — v1.
- Moneda RD$ y US$ con tasa del día — v1.

## 7. 🧾 Facturación electrónica e-CF (DGII) — v1

Ver detalle en [05-cumplimiento-rd.md](05-cumplimiento-rd.md).

- Emisión de **e-CF**: E31 (Crédito Fiscal), E32 (Consumo), E33 (Nota de Débito), E34 (Nota de Crédito), y comprobantes gubernamentales cuando aplique.
- Soporte para **NCF tradicionales** (B01, B02…) durante la transición.
- Firma con certificado digital, envío a la DGII, consulta de estado, **código QR** y representación impresa.
- Validación de RNC contra el padrón DGII.
- Manejo de ITBIS (servicios de salud generalmente exentos; productos pueden estar gravados — configurable).
- Contingencia cuando la DGII no responde (cola de reintento).
- Reportes **606 / 607 / 608** exportables.

## 8. 🏥 ARS / Seguros médicos — v1

- Catálogo de ARS (SENASA, ARS Humano, Universal, Mapfre Salud, Palic, Monumental, Reservas, Futuro, Yunén, etc.) y planes.
- Tabla de coberturas por procedimiento, topes anuales y copagos.
- Registro de **número de autorización** por procedimiento.
- Agrupación de servicios para **reclamaciones** periódicas y conciliación de pagos/glosas.
- Exportación en formato requerido por cada ARS (plantillas configurables).

## 9. 💬 Comunicación y recordatorios — v1

- Recordatorios automáticos de cita (24 h / 2 h antes) por **WhatsApp Business Cloud API**, SMS o email.
- Confirmación/cancelación con un clic.
- Mensajes de cumpleaños, recall de limpieza cada 6 meses, seguimiento post-operatorio.
- Plantillas personalizables.
- Modo "sin API": enlaces `wa.me` prellenados para enviar manualmente (gratis).

## 10. 🖼️ Imágenes y documentos — v1

- Subida de radiografías periapicales/panorámicas, fotos intraorales, documentos (cédula, carnet ARS).
- Asociación a pieza dental y a visita.
- Comparación antes/después.
- (Futuro) Visor DICOM (Cornerstone.js / OHIF) e integración con sensores.

## 11. 📦 Inventario — v1

- Materiales e insumos, unidades, proveedores.
- Lotes y fechas de vencimiento (anestésicos, resinas).
- Descargo automático por procedimiento (kits).
- Alertas de stock mínimo; órdenes de compra.
- Trabajos de **laboratorio dental** (coronas, prótesis): envío, fecha de entrega, costo.

## 12. 📊 Reportes y tablero — v1

- Tablero: citas del día, ingresos del día/mes, pacientes nuevos, tasa de inasistencia.
- Producción por doctor y por procedimiento.
- Cuentas por cobrar y antigüedad de saldos.
- Reporte por ARS (facturado, cobrado, glosado).
- Exportación a Excel/CSV.

## 13. ⚙️ Administración y seguridad — MVP

- Multi-sucursal, sillones, horarios.
- Usuarios y **roles**: Administrador, Odontólogo, Asistente, Recepción, Contabilidad. Permisos granulares.
- **2FA** (TOTP), políticas de contraseña, cierre de sesión por inactividad.
- **Bitácora de auditoría** (quién vio/modificó qué expediente y cuándo).
- Respaldos automáticos y exportación completa de datos.
- Datos del consultorio: logo, RNC, exequátur de cada doctor, secuencias NCF.

## 14. 🌐 Portal del paciente — Futuro

- Agendamiento online según disponibilidad.
- Ver citas, presupuestos, estado de cuenta, facturas.
- Llenar el cuestionario de salud antes de llegar.
- Pagos en línea (Azul, CardNet, PayPal).

## 15. 🔌 Integraciones — Futuro

- API pública REST documentada (OpenAPI) y webhooks.
- Exportación HL7 FHIR (recursos `Patient`, `Appointment`, `Procedure`).
- Integración con software contable.
- App móvil (React Native / Expo) para doctores.

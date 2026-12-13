# Auditoría: Codificación CIE-11 y SNOMED

> Generado con `npm run lexicon:audit` el 2026-12-09. La tabla se regenera con los datos actuales; **lo que escribas en «Decisión» se conserva**. Al corregirse, un caso pasa a «Resueltos» con su decisión.

## Qué revisa

Los códigos CIE-11 (`mappings.cie11.code`) y SNOMED CT (`mappings.snomed_ct.concept_id`) de cada término: si coinciden con los de la carpeta heredada `lexicon/mappings/` (que la app no usa) y si dos términos distintos llevan el mismo código.

## Por qué importa

Dos fuentes con códigos distintos significan que al menos una está mal. Y dos conceptos distintos con el mismo código significan que uno de los dos está mal codificado, o que la clasificación no los distingue. Un código incorrecto en material docente se copia a notas clínicas y a trabajos.

## Cómo decidir

- Verifica cada código en el navegador oficial de la CIE-11 (icd.who.int/browse) con la versión vigente, y el de SNOMED en el navegador de SNOMED CT.
- Muchos síntomas no tienen un código propio en la CIE-11: en ese caso es preferible dejar el campo vacío que forzar un código genérico (`.Y`, `.Z`).
- **Código compartido (`codigo-compartido`):** decide si los dos términos son realmente el mismo concepto (entonces sobra uno de los códigos) o si son distintos (entonces uno está mal). Si la clasificación simplemente no distingue los grados —por ejemplo la CIE-11 no tiene código propio para el sopor— anótalo con su motivo en `taxonomy/codigos_compartidos_aceptados.json` y el aviso desaparece.
- Los códigos CIE-11 residuales (`.Y` «otros especificados», `.Z` «no especificado») no se revisan: están hechos para agrupar varios conceptos y la regla ya los excluye.
- Cuando todos los casos estén resueltos, la carpeta `lexicon/mappings/` se puede eliminar.

## Cómo corregir

Edita `mappings.cie11.code` o `mappings.snomed_ct.concept_id` en el archivo del término y vuelve a firmarlo con `npm run term:review` (cambiar los mappings invalida la firma). Para aceptar un código compartido, anótalo en `taxonomy/codigos_compartidos_aceptados.json`. Anota en «Decisión» el código elegido y la fecha de consulta.

Después de corregir: `npm run build:lexicon`, `npm test` y vuelve a generar esta auditoría.

## Clasificación de los casos

Criterio clínico registrado en `docs/auditorias/03-dominios-gaps-aceptados.json` (2026-12-09), fuente de verdad de esta tabla. Para reclasificar un término, edita ese archivo y vuelve a generar la auditoría; no se anota en los JSON de término porque es criterio editorial, no contenido clínico (evita re-firmas).

- **`ruido_legitimo`** (0) — El término no puede ni debe ser un descriptor del Integrador (es el eje de la dimensión, un síndrome, un término paraguas, un concepto histórico o un constructo fenomenológico). No es deuda.
- **`gap_aceptado`** (3) — Existe un descriptor cercano pero se decidió deliberadamente NO enlazar: daría falsa precisión, rompería una escala observacional o exigiría migrar datos sin ganancia clínica.
- **`deuda_real`** (0) — Debería resolverse: falta un descriptor que clínicamente sí corresponde.

| Clasificación | Casos |
|---|---:|
| `gap_aceptado` · escala_observacional | 1 |
| `gap_aceptado` · variante_fenomenica | 2 |
| **Total** | **6** |

### Procedencia de cada clasificación

- **`clinical_review`** (1) — Clasificación decidida explícitamente por el clínico, caso por caso. No requiere revisión adicional.
- **`rule_based`** (2) — Clasificación asignada por regla (term_kind, granularity, prefijo o coincidencia con el subcomponente). Defendible bajo el criterio de emd-l40, pero no revisada clínicamente de forma individual: conviene verificarla cuando aparezca un caso de uso real que toque el término (OSCE nuevo, consumidor del Integrador, petición clínica), no en un barrido masivo.

Criterios aplicados:

- Síndrome, estado, término paraguas o concepto histórico sin descriptor exacto en el Integrador → ruido_legitimo.
- El término nombra la dimensión misma (el subcomponente) → ruido_legitimo: un eje nunca es valor de sí mismo.
- Descriptor disyuntivo (X_o_Y) → gap_aceptado: representa una disyunción observacional de cribado, no el mapeo de un constructo.
- Descriptor de escala observacional → gap_aceptado: no se divide por etiología; la etiología va en differential_context del término. La etiología es un eje distinto del nivel, no un valor del nivel (Laureys 2005).
- Subtipo de un descriptor ya poseído por un término genérico → gap_aceptado: enlazar el genérico a un subtipo da falsa precisión.
- Equivalencia dudosa entre término y descriptor → gap_aceptado: solo se enlaza si es el mismo concepto.
- Falta un grado clínico real en la escala → deuda_real.
- Alcance de nivel_de_conciencia: es una escala de wakefulness (nivel de alerta), no de awareness (contenido). No agota la conciencia; el contenido se evalúa en DOM-10, DOM-11 y el subcomponente orientacion de DOM-01. Un wakefulness conservado con awareness ausente se registra combinando dominios, no con un único término.
- No se crean términos en lexicon/terms/ para síndromes clínicos que no sean signos del examen mental (p. ej. estado vegetativo, estado de conciencia mínima). Su lugar, si algún día hacen falta, es un campo related_disorders del término, igual que se decidió para SOM_001/SOM_002 en emd-ccd.

### Referencias que respaldan el criterio

- Laureys S. The neural correlate of (un)awareness: lessons from the vegetative state. Trends Cogn Sci. 2005;9(12):556-559. — *ámbito: `DOM-01.nivel_de_conciencia`*
  - La conciencia tiene dos ejes: wakefulness/arousal (nivel) y awareness (contenido). La escala alerta → somnolencia → obnubilación → sopor → estupor → coma es una escala de wakefulness; el sopor es un punto de ese continuo, no un sinónimo de estupor.
  - La etiología es un eje distinto que se cruza con el nivel: en un mismo nivel bajo de wakefulness conviven causas orgánicas, psiquiátricas, tóxicas y postictales. Por eso el descriptor de escala no se divide por etiología.
  - nivel_de_conciencia no agota la conciencia: la awareness se evalúa en otros dominios (DOM-10 cognición, DOM-11 juicio e insight, y el subcomponente orientacion de DOM-01). Un paciente con wakefulness conservado y awareness ausente se registra combinando dominios, no con un solo término.
  - **Límites:** El artículo no define «sopor» (terminología clínica europea, no neuroscientífica) ni aborda la distinción sopor/estupor, que es clínica (arousability ante estímulos dolorosos). No contradice la decisión: la respalda y le pone límites.

## Casos pendientes (6)

### Código CIE-11 o SNOMED compartido por varios términos (6)

| Término o campo | Hallazgo | Decisión | Clasificación |
|---|---|---|---|
| AFF_032 · Raptus <!-- k:6b343f7b7f --> | SNOMED 247859007 también en VOL_007 — si son el mismo concepto, sobra uno; si no lo son, uno de los dos códigos está mal. Para aceptar el código compartido, anótalo con su motivo en taxonomy/codigos_compartidos_aceptados.json |  | `gap_aceptado` · variante_fenomenica |
| ARC_002 · Amentia <!-- k:e50fa85bd6 --> | SNOMED 416180004 también en MEM_022 — si son el mismo concepto, sobra uno; si no lo son, uno de los dos códigos está mal. Para aceptar el código compartido, anótalo con su motivo en taxonomy/codigos_compartidos_aceptados.json |  |  |
| CNS_011 · Estupor orgánico <!-- k:a9738e3e44 --> | CIE-11 MB20.0 también en MEM_025 — si son el mismo concepto, sobra uno; si no lo son, uno de los dos códigos está mal. Para aceptar el código compartido, anótalo con su motivo en taxonomy/codigos_compartidos_aceptados.json |  | `gap_aceptado` · escala_observacional |
| MEM_022 · Onirismo <!-- k:287978980d --> | SNOMED 416180004 también en ARC_002 — si son el mismo concepto, sobra uno; si no lo son, uno de los dos códigos está mal. Para aceptar el código compartido, anótalo con su motivo en taxonomy/codigos_compartidos_aceptados.json |  | `gap_aceptado` · variante_fenomenica |
| MEM_025 · Sopor <!-- k:f5b75d3d44 --> | CIE-11 MB20.0 también en CNS_011 — si son el mismo concepto, sobra uno; si no lo son, uno de los dos códigos está mal. Para aceptar el código compartido, anótalo con su motivo en taxonomy/codigos_compartidos_aceptados.json |  |  |
| VOL_007 · Impulsividad <!-- k:aef5ca50ac --> | SNOMED 247859007 también en AFF_032 — si son el mismo concepto, sobra uno; si no lo son, uno de los dos códigos está mal. Para aceptar el código compartido, anótalo con su motivo en taxonomy/codigos_compartidos_aceptados.json |  |  |

## Resueltos

- 2026-11-27 · THO_009 · Perseveración: el término dice MB20.Z; lexicon/mappings/ dice MB25.03 — decisión: MB21.9 Perseveration, verificado en bloque MB21 (2026-11-27)
- 2026-11-27 · THO_006 · Fuga de ideas: el término dice MB20.Z; lexicon/mappings/ dice MB25.01 — decisión: MB25.1 Flight of ideas (2026-11-27)
- 2026-11-27 · THO_005 · Ensalada de palabras: el término dice MB20.Z; lexicon/mappings/ dice MB25.00 — decisión: MB25.03 Incoherence (2026-11-27)
- 2026-11-27 · RSK_003 · Autolesión no suicida (NSSI): sin código propio; lexicon/mappings/ propone MB23.R — decisión: Sin equivalente CIE-11: MB23.R es intento suicida, no NSSI (2026-11-27)
- 2026-11-27 · RSK_002 · Acceso a medios letales: sin código propio; lexicon/mappings/ propone MB23.S — decisión: Sin equivalente CIE-11: factor ambiental (2026-11-27)
- 2026-11-27 · RSK_001 · Riesgo autolítico (general): sin código propio; lexicon/mappings/ propone MB26.A — decisión: Sin equivalente CIE-11: riesgo global != ideación (2026-11-27)
- 2026-11-27 · PER_014 · Ilusión: sin código propio; lexicon/mappings/ propone MB27.4 — decisión: MB27.4 Illusions (2026-11-27)
- 2026-11-27 · PER_012 · Distorsión perceptiva visual: sin código propio; lexicon/mappings/ propone MB27.22 — decisión: Sin equivalente CIE-11 propio (2026-11-27)
- 2026-11-27 · PER_011 · Alucinosis: sin código propio; lexicon/mappings/ propone MB27.23 — decisión: Sin equivalente CIE-11 propio (2026-11-27)
- 2026-11-27 · PER_010 · Alucinación verdadera: sin código propio; lexicon/mappings/ propone MB27.4 — decisión: MB27.2 Hallucinations (2026-11-27)
- 2026-11-27 · PER_005 · Alucinaciones hipnagógicas: sin código propio; lexicon/mappings/ propone 6B40 — decisión: MB27.23 Hypnagogic hallucinations (2026-11-27)
- 2026-11-27 · AFF_018 · Fatiga emocional: el término dice QD85; lexicon/mappings/ dice MB24.6 — decisión: Sin equivalente CIE-11: QD85 es burnout ocupacional (2026-11-27)
- 2026-11-27 · AFF_017 · Eutimia: sin código propio; lexicon/mappings/ propone MB24.1 — decisión: Sin equivalente CIE-11: estado basal normal (2026-11-27)
- 2026-11-27 · AFF_016 · Euforia: el término dice MB24.Y; lexicon/mappings/ dice MB24.0 — decisión: MB24.9 Euphoria (2026-11-27)
- 2026-11-27 · AFF_014 · Disforia: el término dice MB24.Y; lexicon/mappings/ dice MB24.4 — decisión: MB24.7 Dysphoria (2026-11-27)
- 2026-11-27 · AFF_011 · Atimia: el término dice MB24.Z; lexicon/mappings/ dice MB24.C — decisión: Sin equivalente CIE-11 (2026-11-27)
- 2026-11-27 · AFF_009 · Apatía: el término dice MB24.Y; lexicon/mappings/ dice MB24.2 — decisión: MB24.4 Apathy (2026-11-27)
- 2026-11-27 · AFF_008 · Ansiedad afectiva: sin código propio; lexicon/mappings/ propone MB24.Z — decisión: Vacío: subtipo de MB24.3 ya asignado a AFF_007 (2026-11-27)
- 2026-11-27 · AFF_007 · Ansiedad: el término dice MB24.2; lexicon/mappings/ dice MB24.3 — decisión: MB24.3 Anxiety (2026-11-27)
- 2026-11-27 · AFF_003 · Ambivalencia: sin código propio; lexicon/mappings/ propone MB24.63 — decisión: MB24.0 Ambivalence (2026-11-27)
- 2026-11-27 · AFF_002 · Alexitimia: el término dice MB24.Y; lexicon/mappings/ dice MB24.8 — decisión: Sin equivalente CIE-11 (2026-11-27)
- 2026-11-27 · AFF_001 · Afecto constreñido: sin código propio; lexicon/mappings/ propone MB24.5 — decisión: MB24.60 Constricted affect (2026-11-27)

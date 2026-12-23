# Revisión clínica y de UI/UX — diciembre 2026

> Revisión hecha con asistencia de IA el 2026-12-05 sobre el léxico vigente (285 términos), los 35 casos OSCE y la interfaz. **No sustituye la revisión clínica firmada**: ningún término se modificó ni se volvió a firmar. Corregir un término cambia su huella y lo deja como «cambió tras revisarse» hasta que lo firmes de nuevo con `npm run term:review`.
>
> Grado de certeza: lo marcado como **error** se apoya en una contradicción interna del propio léxico o en una fuente primaria conocida. Lo marcado como **verificar** es una sospecha razonable que conviene contrastar con la fuente (navegador CIE-11 de la OMS, SNOMED CT o el texto original).
>
> **Estado actualizado el 2026-12-23.** Las secciones 1 a 4 y el anexo son el **registro histórico** del hallazgo original y no se han reescrito: describen lo que se encontró el 2026-12-05 y la mayor parte ya está corregido. Antes de actuar sobre cualquier punto, consultar la **§ 0**, que es el único apartado con el estado vigente verificado término a término y el bead que lo rastrea.

## 0. Correcciones aplicadas (2026-12-05) y pendientes

**Aplicado en 63 términos y re-firmado el 2026-12-08.** Dictamen CACB 2026-12-08: *aprobado con observaciones menores*; verificado HIS_007 sin duplicar y esquema de mappings sin dependencia de campos vacíos. Se aplicaron además las dos perlas docentes opcionales del dictamen: CNS_009 (síncope convulsivo) y AFF_001 (contexto depresión/TOC/pródromo). `npm run validate`: 0 errores, 0 avisos. El documento de trabajo `revision-pendiente-2026-12.md` se eliminó por obsoleto (queda en el historial git).

- Inglés mezclado («with», «and») traducido en 21 términos.
- Errores conceptuales corregidos: AFF_001, CNS_009, COG_002, MEM_011, HIS_005, HIS_007, HIS_008, DEL_002, DEL_003, SELF_001, SELF_006, SPE_009, TALD_014, TALD_015, VOL_004 (incluida la contradicción con NEU_007), CAT_004 y PER_009.
- Erratas: MEM_010, MEM_013 y SELF_007.
- Alertas nuevas: DEL_016 Erotomanía, DEL_012 Querulante y PER_019 Palinopsia.
- Reescritas en prosa clara, con el mismo contenido clínico: CNS_001, CNS_004, CNS_008, CNS_010, NEG_001, NEG_002 (sin exclusiones duplicadas) y NEG_003.
- **Códigos CIE-11 retirados por erróneos** (no se pudo consultar a la OMS desde el entorno, así que no se pusieron otros en su lugar): DEL_009, MEM_025, PER_007, PER_015, PER_018 y PER_022; se quitó también la URI duplicada de PER_008. → **Recodificados por `emd-scs`**, verificado el 2026-12-09: DEL_009 `MB26.07` *Persecutory delusion* (+ SNOMED 71363004), MEM_025 `MB20.0` *Stupor* (+ SNOMED 62944002), PER_007 `MB27.2Y` *Other specified hallucinations*, PER_018 `9D54` *Visual illusions*. La URI duplicada de PER_002/PER_008 ya no existe (PER_002 conserva `MB27.20`). **PER_015 y PER_022 quedaron sin código CIE-11**, solo con SNOMED.
- Códigos vacíos o «N/A» retirados: APP_005, ARC_004, CNS_011, INS_011, MEM_029, MEM_030, MOT_011, MOT_012 y NEU_008.
- `scripts/test_lexicon_tools.mjs`: se actualizó la huella de MEM_011 en la instantánea de definiciones críticas (el cambio fue deliberado).

### Estado de los pendientes — verificado término a término el 2026-12-23

**Resueltos: ya no requieren acción.**

| Pendiente original | Estado verificado | Bead |
|---|---|---|
| Recodificar DEL_009, MEM_025, PER_007, PER_015, PER_018, PER_022 | Cuatro recodificados; PER_015 y PER_022 sin CIE-11 pero con SNOMED correcto | `emd-scs` (cerrado) |
| SER_001 / SNM_001 compartían `EH60` | Ya no: SER_001 `8D85`, SNM_001 `8A0Y` | `emd-scs` (cerrado) |
| AFF_013 llevaba el código del síntoma (`MB24.5`) | AFF_013 ahora `6A70` *Single episode depressive disorder*; `MB24.5` queda en AFF_035 Ánimo depresivo, que es donde corresponde | `emd-scs` (cerrado) |
| MEM_008 y MEM_009 compartían SNOMED | `17842005` queda solo en MEM_008; MEM_009 sin SNOMED | `emd-scs` (cerrado) |
| ARC_009 enlazaba a trastorno histriónico | Enlace retirado (ARC_009 sin CIE-11 ni SNOMED) | `emd-scs` (cerrado) |
| ARC_016 con `term_kind` «estado» siendo histórica | Corregido a `concepto_historico` | `emd-950` (cerrado) |
| INS_010 «Noesis de recuperación» sin fuente | Renombrado a **«Depresión postpsicótica»**, que sí tiene literatura | `emd-wig` (cerrado) |
| MEM_005, MEM_017, RSK_003, SOM_001, ARC_015, ARC_016, ARC_017 sin fuente | Verificados; MEM_017, RSK_003, SOM_001, ARC_015, ARC_016 y ARC_017 llevan `provenance` poblado | `emd-wig` (cerrado) |
| OSCE_010 / 018 como síndrome ansioso-obsesivo | Ahora `sindrome_toxico_abstinencia` | `emd-8g4` (cerrado) |
| OSCE_014 / 015 / 035 forzados en síndrome cognitivo | Ahora `sindrome_externalizante_impulsivo`; el motor ya tiene la categoría | `emd-8g4` (cerrado) |
| OSCE_034 sin signos vitales ni descarte de catatonia maligna/SNM | Ambos figuran en `mandatory_checks` | `emd-8g4` (cerrado) |
| Errata `urgencia_psiquiatricas` (plural) en OSCE_034 | Corregida a singular | `emd-8g4` (cerrado) |
| 159 términos fuera de las listas de su dominio | Cerrado por decisión clínica: 6 enlaces reales ejecutados y los 153 restantes clasificados en `auditorias/03-dominios-gaps-aceptados.json` (0 `deuda_real`) | `emd-u7b`, `emd-ehs` (cerrado) |
| Texto de plantilla (residuo) | Resuelto en 46 términos (20 TALD + 26 no-TALD) con 0 cadenas repetidas (`>=3` términos) e inglés residual traducido en `DOM-03` y `DOM-04` | `emd-9x3` (cerrado) |
| ~~Vocabulario de relaciones de dominio~~ | **Diagnóstico erróneo, descartado.** La validación **sí** funciona: `controlled_vocabularies.json` → `controlled_vocabularies.domain_relation` lista exactamente las 27 relaciones en uso, y `lexicon_checks.js:106` extrae ese nivel. `frequent_misclassification` retirada de `taxonomy/relations.vocab.json` en `emd-804` | `emd-3ly` (cerrado: premisa falsa) |
| Regla de auditoría para códigos compartidos | Implementada la regla `--regla codigo-compartido` en `scripts/lexicon_checks.js`, integrada en `02-codificacion-cie11` (excluye residuales `.Y`/`.Z`) y lista de excepciones en `taxonomy/codigos_compartidos_aceptados.json` (`b2532fc`) | `emd-5pa` (criterio 3 hecho) |
| Nombre canónico de NEG_001 con inglés | Renombrado a `"Aislamiento/retraimiento social"` y re-firmado; `"social withdrawal"` y `"asociality"` pasan a `synonyms_and_slang` | `emd-804` (cerrado) |
| Prefijo MEM en términos de conciencia | **Aceptado por decisión:** MEM_001 *Alteración de conciencia*, MEM_011 *Delirium* y MEM_025 *Sopor* conservan el prefijo `MEM` para no romper referencias cruzadas en exclusiones, `term_links`, casos OSCE y registro | `emd-804` (cerrado) |
| Escala de conciencia incompleta en el extremo leve | **Aceptado por decisión:** se mantiene la asimetría documentada entre el descriptor operativo `somnolencia` en `DOM-01.nivel_de_conciencia` y el término `CNS_007` *Letargo* (grados distintos sin equivalencia forzada) | `emd-804` (cerrado) |
| `frequent_misclassification` sin uso en `relations.vocab.json` | Retirada de `taxonomy/relations.vocab.json`; el vocabulario autoritativo es `taxonomy/controlled_vocabularies.json` | `emd-804` (cerrado) |

**Sigue pendiente (único bead activo: `emd-5pa`, P3 · `in_progress`).**

| Pendiente | Detalle verificado (2026-12-23) | Bead |
|---|---|---|
| SNOMED erróneos compartidos (4 términos) | `247859007` (*Fear of not waking from general anesthetic*) en `AFF_032` *Raptus* / `VOL_007` *Impulsividad* y `416180004` (*Hemoglobin SS disease without crisis*) en `ARC_002` *Amentia* / `MEM_022` *Onirismo*: **erróneos en ambos términos de cada par**; retirar o recodificar los cuatro | `emd-5pa` |
| `MB20.0` compartido entre `CNS_011` y `MEM_025` | `MB20.0` (*Stupor*, que en CIE-11 v2026-01 agrupa *Semicoma* y no tiene código propio para sopor). Decidir si se acepta y anota en `taxonomy/codigos_compartidos_aceptados.json` o se retira de `MEM_025` | `emd-5pa` |
| Política de mapping ausente sin ratificar | **205** términos sin CIE-11 (`80` con código) y **190** sin SNOMED (`95` con código). Falta criterio escrito que distinga «no existe código en la clasificación» de «pendiente de búsqueda» | `emd-5pa` |
| `provenance` vacío en tres términos verificados | `INS_010`, `MEM_005` y `MEM_024` siguen sin campo `provenance` poblado pese a la verificación de `emd-wig` | `emd-5pa` |
| Auditoría de códigos únicos | Limitación documentada: `--regla codigo-compartido` solo detecta códigos repetidos en ≥2 términos; conviene auditar los `80` CIE-11 y `95` SNOMED únicos contra los navegadores oficiales | `emd-5pa` (seguimiento) |
| Prueba `npm run test:pwa` | Hueco conocido de entorno: requiere instalar `playwright` (`npm i -D playwright`) | Sin bead |

## 1. Prioridad alta: errores que la ficha muestra hoy

| ID | Término | Problema | Acción sugerida |
|---|---|---|---|
| DEL_009 | Delirio persecutorio | CIE-11 «MB20.1», el mismo código que Coma (CNS_002); URI de relleno `…/entity/12345678` | Recodificar en la familia MB26 (contenido del pensamiento) y verificar |
| SER_001 / SNM_001 | Síndrome serotoninérgico / neuroléptico maligno | Comparten el código CIE-11 EH60 | Verificar y separar |
| MEM_025 | Sopor | MB21.Z (cognición); el nivel de conciencia es MB20 | Recodificar |
| PER_007, PER_015, PER_018 | Extracampina, Imagen eidética, Micropsia | Códigos MB24 (afecto) con etiquetas de percepción visual | Recodificar en MB27 o el bloque visual que corresponda |
| PER_022 | Sentido de presencia | «MB2Z» con etiqueta de sistema nervioso | Verificar |
| PER_002 / PER_008 | Comentadoras / Funcional | Comparten la URI 20703444 con códigos distintos | Corregir una de las dos |
| VOL_004 vs NEU_007 | Flexibilidad cérea / Paratonía | Uno dice que la paratonía es negativismo y el otro que no lo es; además VOL_004 usa «tubo de plomo», que es la rigidez extrapiramidal | Unificar con NEU_007 y quitar «plomo» |
| SELF_006 | Desrealización | La alerta remite a PER_014 (Ilusión) en lugar de PER_012 (Distorsión visual) | Cambiar la referencia |
| TALD_015 | Parafasia semántica | Definición invertida | Reescribir |
| TALD_014 | Parafasia fonémica | La define como un problema de articulación (eso es la disartria) | Selección o secuencia de fonemas |
| CNS_009 | Síncope | «Recupera en minutos u horas»: el síncope se recupera en segundos o pocos minutos | Corregir; una recuperación de horas sugiere otra causa |
| COG_002 | Confabulación | «Patognomónico de Korsakoff» | Quitar «patognomónico» |
| MEM_011 | Delirium | «Siempre secundario a causa identificable» y «nivel de conciencia» | Ajustar al DSM-5 (atención y conciencia del entorno; causa a veces multifactorial o no hallada) |
| HIS_007 | Locura lúcida | «Folie lucide» es de Trélat (1861); lo de Pinel es «manie sans délire» (1801) | Corregir la atribución y la cronología |
| HIS_008 | Esquizofrenia simple | La describió Diem (1903), no Bleuler | Corregir |
| HIS_005 | Ninfomanía | Cita una categoría CIE-11 inexistente; errata «nimfomanía» | 6C72 trastorno por comportamiento sexual compulsivo |
| DEL_002 | BLIPS | Incluye «interrupciones del curso del pensamiento» (eso es bloqueo) | Síntomas psicóticos francos de menos de una semana, autolimitados |
| AFF_001 | Afecto constreñido | La definición y su exclusión se contradicen sobre la intensidad | Unificar |
| AFF_013 / AFF_035 | Depresión / Ánimo depresivo | El síndrome lleva el código del síntoma (MB24.5) | Revisar codificación del síndrome |

## 2. Prioridad media: precisión clínica

- **Riesgo incoherente**: DEL_016 Erotomanía y DEL_012 Delirio querulante (r0, sin alerta), mientras ARC_018 Paranoia querulans advierte del acoso a terceros. Ambos tienen riesgo de acoso documentado. Sigue pendiente la definición de la escala 0-5 (auditoría de taxonomía).
- **Afirmaciones absolutas**: SELF_001 («altamente sugestivo de esquizofrenia»; los síntomas de primer rango tienen especificidad moderada), SPE_009 y VOL_004 («patognomónico»), PER_009 («altamente sugestivo de alucinógenos»), INS_003 («insight casi cero»), MEM_005 («causa más aceptada: isquemia venosa»).
- **Definiciones que restringen de más**: DEL_003 Celotipia («sin base real»: el delirio se define por la inferencia, no por la falsedad), MEM_017 Fuga (la identidad nueva no es requisito), RSK_003 Autolesión no suicida (la función no es solo alivio), SOM_001 Dismorfofobia (en DSM-5 la forma delirante sigue siendo dismórfica).
- **Sin fuente**: INS_010 «Noesis de recuperación» (término no localizado en la literatura), MEM_024 Presque vu («normal hasta 1-2 veces por semana»).
- **Alertas que faltan o sobran**: PER_019 Palinopsia no tiene alerta neurológica. CAT_004 recomienda usar el Mitmachen para descartar simulación, lo que no tiene base: mejor explorar Bush-Francis y considerar la prueba de lorazepam. AKT_001 lista el riesgo suicida como diagnóstico diferencial.
- **Historia**: ARC_015 (fecha 1810 y exclusión mal emparejada), ARC_017 («esquizofrenia residual»).

## 3. Calidad de redacción (visible en las fichas)

- **Inglés mezclado**: «with» en DEL_002, DEL_006, DEL_013, DEL_014, DEL_016, DEL_018, DEL_020, DEL_023-026, DEL_030, DEL_031, MEM_001 y MEM_018; «and» en AKT_001, DEL_002, PER_012, PER_017, PER_018, PER_019 y PER_023. Es un cambio mecánico, pero obliga a firmar de nuevo esos términos.
- **Texto de plantilla**: 35 términos con los mismos tres «rasgos requeridos» genéricos («presencia clínica de X…»), 27 con el marcador conductual «Se observan signos conductuales coherentes con X», más de 50 con la alerta genérica de «integración sindromática», unos 50 con las mismas dos trampas cognitivas y 45 con la misma nota docente. No enseñan nada específico del término.
- **Redacción ininteligible**: CNS_001 Anergia, CNS_004 Estados oniroides, CNS_008 Moria, CNS_010 Trance, NEG_001 Aislamiento social, NEG_002 Alogia (con exclusiones duplicadas y tono coloquial) y NEG_003 Autocuidado. Hay que reescribirlas.
- **Erratas y términos**: «depersonalización» (MEM_013), «preclásico» por «prerreflexivo» (SELF_007), «awareness» (MEM_010), nombre canónico en inglés (NEG_001), «catatonía/catatonia» y «delírium/delirium» mezclados.
- **Higiene de datos**: códigos vacíos `""` en APP_005, CNS_011, INS_011, MEM_029, MEM_030, MOT_011, MOT_012 y NEU_008; «N/A» en ARC_004; MEM_008 y MEM_009 comparten SNOMED; ARC_016 Neurastenia tiene tipo «estado» siendo histórica; ARC_009 Histeria enlaza a «trastorno histriónico de la personalidad».

## 4. Casos OSCE

- OSCE_010 y OSCE_018 (abstinencia alcohólica) se clasifican como síndrome ansioso-obsesivo; es un cuadro tóxico-médico.
- OSCE_014, 015 y 035 se fuerzan en «síndrome cognitivo» porque el motor no tiene categoría de impulsividad o externalizante.
- OSCE_034 (catatonia tras suspender el antipsicótico) no exige signos vitales ni descartar catatonia maligna o SNM.
- Casi duplicados: 010/018, 011/019, 015/035 y 001/016.

## 5. Lo que se verificó sin hallazgos

- Validador del léxico: 0 errores y 0 avisos. Las 285 fichas se renderizan sin errores.
- Los 24 números de ítem de la escala TALD coinciden con la escala original (Kircher et al., 2014).
- Atribuciones históricas comprobadas: Lasègue y Falret 1877, Prichard 1835, Falret 1854, Kraepelin 1899, Bleuler 1908, Janet 1903, Lhermitte 1922 y 1983, Pick 1903, Freud 1895, Kapur 2003, Beard, Magnan, Esquirol (lipemanía).
- Pánico: 4 de 13 síntomas (DSM-5). Hipomanía de 4 días o más y manía de 7 días o más (DSM-5).

## 6. UI/UX

- axe-core (WCAG 2.0/2.1/2.2 AA y buenas prácticas): **0 violaciones** en inicio, búsqueda, ficha, Dominios, Casos, caso OSCE, Integrador, Práctica y Acerca de, en modo claro y oscuro.
- Ningún objetivo táctil mide menos de 24 px. Hay foco visible en todos los elementos tabulables. La búsqueda y la apertura de fichas funcionan solo con teclado.
- **Corregido**: el foco quedaba tapado por la barra inferior al tabular (WCAG 2.4.11). Se añadió `scroll-padding` en `main`.
- **Corregido**: el aviso de donativo tapaba opciones en Práctica y botones en el Integrador; ahora se oculta en esas dos vistas.
- **Corregido** (revisión anterior): con almacenamiento bloqueado o lleno, las fichas no se abrían.

---

## Anexo: notas de trabajo por lote
## Lote 1 (AFF, AKT, APP, ARC, CAT, CNS)
- AFF_001 Afecto constreñido: la definición dice «reducción del rango e intensidad», pero la exclusión con Embotamiento dice que en el constreñido «se conservan» intensidad y reactividad. Contradicción interna.
- AFF_013 Depresión (síndrome) y AFF_035 Ánimo depresivo (síntoma) comparten CIE-11 MB24.5 «Depressed mood». El síndrome queda codificado como síntoma.
- CNS_009 Síncope: «recupera total lucidez en minutos u horas». La recuperación del síncope es de segundos a pocos minutos; una recuperación de horas orienta a otra causa (postictal, etc.).
- CAT_004 Mutismo catatónico, alerta: «Evaluar siempre con la prueba de la respuesta ante la presión (Mitmachen) para distinguir de simulaciones». El Mitmachen no es una prueba de simulación; lo indicado es explorar el resto de signos catatónicos (Bush-Francis) y considerar la prueba de lorazepam.
- ARC_015 Monomanía: la exclusión «Delirio primario (Jaspers)» lleva un motivo que habla del trastorno delirante, no del delirio primario. La fecha «1810» no está verificada (Esquirol suele citarse en 1819/1838).
- ARC_017 Parafrenia: «hoy… trastorno delirante o esquizofrenia residual»: «residual» no corresponde; se asimila más bien a trastorno delirante o esquizofrenia (paranoide / de inicio tardío).
- ARC_016 Neurastenia: term_kind «estado», mientras los demás conceptos históricos son «concepto_historico».
- ARC_009 Histeria: SNOMED enlazado a «Histrionic personality disorder»; la propia alerta dice que el concepto se fragmentó en conversión, disociativos y personalidad histriónica. El enlace es parcial.
- AKT_001 Acatisia: «Riesgo autolítico (general)» aparece como diagnóstico diferencial. Es una complicación, no un diferencial.
- Redacción ininteligible o con calcos: CNS_001 Anergia («estamina-dependientes», «plomización», «leaden paralysis»), CNS_004 Estados oniroides (frase de más de 90 palabras, «disrruptiva»; la exclusión con Onirismo no se entiende), CNS_008 Moria, CNS_010 Trance («inintencionalmente», una sola oración de más de 100 palabras).
- Higiene de datos: APP_005 y CNS_011 tienen códigos vacíos (""), ARC_004 tiene SNOMED «N/A».

## Lote 2 (CNT, COG, DEL, HIS, INS, JUD, MEM 1-13)
- **DEL_009 Delirio persecutorio**: CIE-11 «MB20.1 Delusion» con URI de relleno `https://id.who.int/icd/entity/12345678`. MB20.1 es el mismo código que CNS_002 Coma (familia MB20, trastornos de conciencia). Las ideas delirantes están en MB26 (contenido del pensamiento), igual que CNT_001 (MB26.6) y CNT_002 (MB26.5). Error de código casi seguro; verificar en el navegador de la OMS.
- DEL_002 BLIPS: la definición añade «o interrupciones transitorias del curso de pensamiento». BLIPS (Brief Limited Intermittent Psychotic Symptoms, PACE/CAARMS) son síntomas psicóticos francos de menos de una semana que remiten sin tratamiento; la interrupción del curso es bloqueo, otro fenómeno.
- DEL_003 Celotipia: «sin base real». En el síndrome de Otelo la pareja puede ser de hecho infiel; lo que define el delirio es la vía de inferencia y la convicción, no la falsedad (punto clásico de Jaspers y de Enoch).
- COG_002 Confabulación, alerta: «Signo patognomónico del Síndrome de Korsakoff». No es patognomónico: aparece en aneurisma de comunicante anterior, lesiones frontales y otras causas, y no está en todos los Korsakoff.
- HIS_007 Locura lúcida: atribuida a Pinel («manie sans délire»). «Folie lucide» es de Trélat (1861); lo de Pinel es «manía sin delirio» (1801). La alerta dice que fue reemplazada por la moral insanity (1835), lo que invierte la cronología si se trata del término de Trélat.
- HIS_008 Esquizofrenia simple: «descrito por Bleuler». La describió Diem (1903); Bleuler la incorporó después.
- HIS_005 Ninfomanía: «nimfomanía» (errata). La alerta cita una categoría CIE-11 que no existe («trastorno de control de impulsos con hipersexualidad»); la vigente es 6C72, trastorno por comportamiento sexual compulsivo.
- MEM_011 Delirium: «Siempre secundario a causa médica identificable» y «alteración del nivel de conciencia». El DSM-5 pide evidencia de causa, que a menudo es multifactorial o no se encuentra; su criterio A es la alteración de la atención y de la conciencia del entorno, no del nivel de conciencia.
- MEM_005 Amnesia global transitoria: «la causa más aceptada es isquemia venosa transitoria del hipocampo». La etiología sigue sin establecerse; la congestión venosa es una de varias hipótesis.
- INS_010 «Noesis de recuperación»: no encuentro el término en la literatura que conozco. La depresión postpsicótica sí está descrita, pero el nombre no tiene fuente. Verificar o renombrar.
- MEM_008 y MEM_009 (confabulación espontánea y provocada) comparten SNOMED 405533002.
- Riesgo incoherente: DEL_016 Erotomanía (r0) y DEL_012 Delirio querulante (r0) no tienen alerta, mientras ARC_018 Paranoia querulans advierte del riesgo de acoso a terceros. La erotomanía también tiene riesgo documentado de acoso y violencia.
- DEL_005 «Ekbom»: el epónimo es ambiguo (Willis-Ekbom también nombra las piernas inquietas). Conviene «síndrome de Ekbom (delirio de parasitosis)».
- Terminología: MEM_010 «awareness»; INS_003 «disminuye casi a cero el insight» es una afirmación absoluta.
- Taxonomía: conciencia (MEM_001, MEM_011 Delirium, MEM_025 Sopor) usa el prefijo MEM.

## Lote 3 (MEM 13-30, MOT, NEG, NEU, NSC, PER, PHM)
- **Códigos CIE-11 de la familia equivocada** (inconsistencia interna: el propio léxico usa MB20 para conciencia, MB21 para cognición/memoria, MB24 para afecto y MB27 para percepción):
  - MEM_025 Sopor: MB21.Z «levels of consciousness». Conciencia es MB20 (MB20.0 estupor, MB20.1 coma, MB20.2 obnubilación en otros términos).
  - PER_007 Alucinación extracampina, MB24.Z; PER_015 Imagen eidética, MB24.Z; PER_018 Micropsia, MB24.CZ. Los tres llevan etiquetas de «visual appearance / visual scale distortion» pero códigos de afecto (MB24).
  - PER_022 Sentido de presencia: «MB2Z» con etiqueta «Symptoms or signs involving the nervous system». Los signos neurológicos del léxico están en MB4x (MB47.8, MB4B.1).
  - PER_002 (MB27.20) y PER_008 (MB27.Z) comparten la URI 20703444: uno de los dos está mal.
- MEM_017 Fuga disociativa: presenta la «asunción de identidad nueva» como rasgo definitorio. En DSM-5 y CIE-11 la fuga es amnesia con viaje; la identidad nueva es infrecuente y no se exige.
- MEM_024 Presque vu: «normal hasta 1-2 veces/semana». Umbral sin fuente; parece inventado.
- PER_009 Alucinación refleja: «altamente sugestivo de intoxicación por alucinógenos o patología temporal». También se describe en esquizofrenia; «altamente sugestivo» exagera la especificidad.
- PER_015 Imagen eidética clasificada como «síntoma»: es un fenómeno normal (sobre todo en niños) y debería ser «fenómeno», como el déjà vu.
- PER_019 Palinopsia sin alerta. Merece la misma advertencia neurológica que PER_012: lesión occipitoparietal, fármacos, HPPD.
- MEM_013 Déjà vu: «depersonalización» (errata por «despersonalización»).
- Redacción gravemente deteriorada: NEG_001 Aislamiento social, NEG_002 Alogia (exclusión coloquial: «El paciente Alógico no tiene una gran lentitud por sí per se si le sacas una palabra»; exclusiones duplicadas con Bradipsiquia y Mutismo) y NEG_003 Autocuidado («Síntoma Negativo general Avocativo-Abúlico», «alimentación balanceada basal higiénica de sus procesos corporales»). Hay que reescribirlas.
- NEG_001 lleva el nombre en inglés dentro del nombre canónico: «(social withdrawal/asociality)».

## Lote 4 (RSK, SELF, SER, SNM, SOM, SPE, TALD, THO, VOL)
- **SER_001 Síndrome serotoninérgico y SNM_001 Síndrome neuroléptico maligno tienen el mismo código CIE-11 (EH60).** Son dos entidades distintas que el propio léxico contrasta entre sí; al menos uno de los códigos está mal.
- **VOL_004 Flexibilidad cérea contradice a NEU_007 Paratonía.** VOL_004 dice: «La paratonía es un negativismo motor»; NEU_007 dice: «Se diferencia del negativismo porque no es una oposición activa». VOL_004 además compara con «doblar un tubo de cera o plomo»: «tubo de plomo» es la rigidez extrapiramidal (SNM), justo lo que hay que diferenciar. Y lo llama «signo patognomónico».
- **SELF_006 Desrealización**: la alerta remite a «distorsiones visuales (PER_014)», pero PER_014 es Ilusión. La distorsión perceptiva visual es PER_012.
- TALD_015 Parafasia semántica: la definición está invertida: «Sustitución de una palabra inapropiada por una semánticamente relacionada con la correcta». Debe decir que la palabra correcta se sustituye por otra inapropiada pero semánticamente relacionada.
- TALD_014 Parafasia fonémica: la definición habla de «articulación fonética», pero eso es la disartria, de la que su propia exclusión la distingue (selección y secuenciación de fonemas).
- SELF_007 Disminución de la autoafección: «sentimiento… preclásico» debe ser «prerreflexivo».
- SELF_001 Actos impuestos: «Altamente sugestivo de esquizofrenia». Los síntomas de primer rango tienen especificidad moderada (revisión Cochrane, Soares-Weiser 2015); conviene matizar.
- SPE_009 Pararrespuestas: «signo patognomónico del síndrome de Ganser». Es su rasgo definitorio, pero aparece también en esquizofrenia, demencia y simulación (la propia alerta lo admite).
- SOM_001 Dismorfofobia: la exclusión trata la forma delirante como «delirio somático». En el DSM-5, el trastorno dismórfico corporal con introspección ausente o creencias delirantes sigue siendo dismórfico, no trastorno delirante.
- RSK_003 Autolesión no suicida: «con función de alivio emocional». La función es variada (autocastigo, comunicación, regulación); la definición la restringe.
- SPE_006 Logorrea y SPE_010 Presión de habla: la definición de logorrea incluye «difícil de interrumpir», el rasgo que su exclusión atribuye a la presión de habla.
- Ortografía inconsistente: «catatonía» y «catatonia», «delírium» y «delirium» conviven en el léxico.
- **Verificado sin errores**: los 24 números de ítem de la escala TALD (Kircher et al., 2014) coinciden con los de la escala original, tanto los objetivos (1-21) como los subjetivos (22-30).

## Casos OSCE (35)
- Las referencias a términos son válidas y no hay IDs duplicados.
- **Síndromes mal asignados**: OSCE_010 y OSCE_018 (abstinencia alcohólica temprana: temblor, diaforesis, ansiedad) llevan `sindrome_ansioso_obsesivo`. Es un cuadro tóxico-médico con riesgo de convulsiones y delirium tremens, no un síndrome ansioso-obsesivo.
- OSCE_015 y OSCE_035 (ira explosiva episódica con arrepentimiento: trastorno explosivo intermitente) y OSCE_014 (TDAH frente a hipomanía) llevan `sindrome_cognitivo`. El motor no tiene una categoría de impulsividad o externalizante, y el caso queda forzado en «cognitivo».
- Casos casi duplicados: 010/018, 011/019, 015/035 y 001/016.
- OSCE_034 (catatonia tras suspender el antipsicótico): las comprobaciones obligatorias no incluyen signos vitales ni descartar catatonia maligna o SNM, que es justo el riesgo de ese escenario. La bandera «urgencia_psiquiatricas» tiene una errata (plural).

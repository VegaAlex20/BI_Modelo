
        /* modelo */
        const FACTS = {
            fact_orden_servicio: {
                color: '#22c55e', label: 'fact_orden_servicio', datamart: 'Comercial',
                attrs: [
                    { name: 'id_orden_servicio', badge: 'DG' }, { name: 'id_reserva_credito', badge: 'DG' },
                    { name: 'estado_orden', badge: 'DG' }, { name: 'estado_reserva_credito', badge: 'DG' },
                    { name: 'sk_fecha_creacion', badge: 'FK', dim: 'dim_fecha' }, { name: 'sk_fecha_vigencia', badge: 'FK', dim: 'dim_fecha' },
                    { name: 'sk_cliente', badge: 'FK', dim: 'dim_cliente' }, { name: 'sk_contrato', badge: 'FK', dim: 'dim_contrato' },
                    { name: 'sk_tarifa', badge: 'FK', dim: 'dim_tarifa' },
                    { name: 'subtotal_bob', isMeasure: true }, { name: 'impuesto_bob', isMeasure: true },
                    { name: 'total_bob', isMeasure: true }, { name: 'dias_validez', isMeasure: true },
                    { name: 'monto_reservado_bob', isMeasure: true }, { name: 'limite_credito_bob_snapshot', isMeasure: true },
                    { name: 'saldo_utilizado_bob_snapshot', isMeasure: true }, { name: 'saldo_vencido_bob_snapshot', isMeasure: true },
                    { name: 'credito_disponible_bob_snapshot', isMeasure: true }, { name: 'reserva_aprobada_flag', isMeasure: true },
                    { name: 'orden_count', isMeasure: true },
                ]
            },
            fact_envio_tramo: {
                color: '#3b82f6', label: 'fact_envio_tramo', datamart: 'Operaciones',
                attrs: [
                    { name: 'id_envio', badge: 'DG' }, { name: 'id_viaje', badge: 'DG' }, { name: 'codigo_guia', badge: 'DG' },
                    { name: 'secuencia_tramo', badge: 'DG' }, { name: 'estado_viaje', badge: 'DG' }, { name: 'tipo_carga', badge: 'DG' },
                    { name: 'sk_fecha_carga', badge: 'FK', dim: 'dim_fecha' }, { name: 'sk_fecha_descarga', badge: 'FK', dim: 'dim_fecha' },
                    { name: 'sk_cliente', badge: 'FK', dim: 'dim_cliente' }, { name: 'sk_sucursal_carga', badge: 'FK', dim: 'dim_sucursal' },
                    { name: 'sk_sucursal_descarga', badge: 'FK', dim: 'dim_sucursal' }, { name: 'sk_ruta', badge: 'FK', dim: 'dim_ruta' },
                    { name: 'sk_vehiculo', badge: 'FK', dim: 'dim_vehiculo' }, { name: 'sk_conductor_principal', badge: 'FK', dim: 'dim_conductor' },
                    { name: 'peso_asignado_kg', isMeasure: true }, { name: 'capacidad_kg_viaje', isMeasure: true },
                    { name: 'peso_total_viaje_kg', isMeasure: true }, { name: 'capacidad_disponible_kg', isMeasure: true },
                    { name: 'ocupacion_viaje_pct', isMeasure: true }, { name: 'sobrecapacidad_flag', isMeasure: true },
                    { name: 'duracion_tramo_horas', isMeasure: true }, { name: 'eventos_tramo_count', isMeasure: true },
                    { name: 'dwell_hub_horas', isMeasure: true }, { name: 'velocidad_promedio_kmh', isMeasure: true },
                    { name: 'temp_motor_max_c', isMeasure: true }, { name: 'combustible_inicio_pct', isMeasure: true },
                    { name: 'combustible_fin_pct', isMeasure: true }, { name: 'alertas_total', isMeasure: true },
                    { name: 'alertas_criticas', isMeasure: true }, { name: 'conductores_asignados_count', isMeasure: true },
                    { name: 'conductores_relevo_count', isMeasure: true }, { name: 'viaje_con_relevo_flag', isMeasure: true },
                    { name: 'tramo_count', isMeasure: true },
                ]
            },
            fact_envio_sla: {
                color: '#06b6d4', label: 'fact_envio_sla', datamart: 'Operaciones',
                attrs: [
                    { name: 'id_envio', badge: 'DG' }, { name: 'codigo_guia', badge: 'DG' }, { name: 'tipo_carga', badge: 'DG' },
                    { name: 'id_remitente_entidad', badge: 'DG' }, { name: 'id_destinatario_entidad', badge: 'DG' },
                    { name: 'sk_fecha_registro', badge: 'FK', dim: 'dim_fecha' }, { name: 'sk_fecha_compromiso', badge: 'FK', dim: 'dim_fecha' },
                    { name: 'sk_fecha_cierre', badge: 'FK', dim: 'dim_fecha' }, { name: 'sk_cliente', badge: 'FK', dim: 'dim_cliente' },
                    { name: 'sk_sucursal_origen', badge: 'FK', dim: 'dim_sucursal' }, { name: 'sk_sucursal_destino', badge: 'FK', dim: 'dim_sucursal' },
                    { name: 'sk_estado_final_envio', badge: 'FK', dim: 'dim_estado_envio' },
                    { name: 'peso_kg', isMeasure: true }, { name: 'volumen_m3', isMeasure: true },
                    { name: 'valor_declarado_bob', isMeasure: true }, { name: 'tiempo_total_horas', isMeasure: true },
                    { name: 'desviacion_sla_horas', isMeasure: true }, { name: 'eventos_total_envio', isMeasure: true },
                    { name: 'eventos_recojo_count', isMeasure: true }, { name: 'recojo_on_time_flag', isMeasure: true },
                    { name: 'devuelto_flag', isMeasure: true }, { name: 'envio_count', isMeasure: true },
                ]
            },
            fact_factura_detalle: {
                color: '#a855f7', label: 'fact_factura_detalle', datamart: 'Finanzas y Cartera',
                attrs: [
                    { name: 'id_factura', badge: 'DG' }, { name: 'id_factura_detalle', badge: 'DG' },
                    { name: 'nro_factura', badge: 'DG' }, { name: 'estado_cobro', badge: 'DG' },
                    { name: 'id_envio_ops', badge: 'DG' }, { name: 'id_orden_servicio', badge: 'DG' },
                    { name: 'sk_fecha_emision', badge: 'FK', dim: 'dim_fecha' }, { name: 'sk_fecha_vencimiento', badge: 'FK', dim: 'dim_fecha' },
                    { name: 'sk_cliente', badge: 'FK', dim: 'dim_cliente' },
                    { name: 'cantidad', isMeasure: true }, { name: 'precio_unitario_bob', isMeasure: true },
                    { name: 'total_linea_bob', isMeasure: true }, { name: 'dias_plazo_credito', isMeasure: true },
                    { name: 'linea_count', isMeasure: true },
                ]
            },
            fact_pago: {
                color: '#f97316', label: 'fact_pago', datamart: 'Finanzas y Cartera',
                attrs: [
                    { name: 'id_pago', badge: 'DG' }, { name: 'id_factura', badge: 'DG' }, { name: 'nro_factura', badge: 'DG' },
                    { name: 'estado_cobro_factura_al_pago', badge: 'DG' },
                    { name: 'sk_fecha_pago', badge: 'FK', dim: 'dim_fecha' }, { name: 'sk_fecha_emision_factura', badge: 'FK', dim: 'dim_fecha' },
                    { name: 'sk_fecha_vencimiento_factura', badge: 'FK', dim: 'dim_fecha' },
                    { name: 'sk_cliente', badge: 'FK', dim: 'dim_cliente' }, { name: 'sk_metodo_pago', badge: 'FK', dim: 'dim_metodo_pago' },
                    { name: 'monto_bob', isMeasure: true }, { name: 'dias_cobro_desde_emision', isMeasure: true },
                    { name: 'dias_mora_pago', isMeasure: true }, { name: 'pago_tardio_flag', isMeasure: true },
                    { name: 'pago_count', isMeasure: true },
                ]
            },
            fact_costo_total: {
                color: '#f59e0b', label: 'fact_costo_total', datamart: 'Costos y RRHH',
                attrs: [
                    { name: 'fuente_costo', badge: 'DG' }, { name: 'id_registro_fuente', badge: 'DG' },
                    { name: 'id_viaje', badge: 'DG' }, { name: 'categoria_gasto_fijo', badge: 'DG' },
                    { name: 'tipo_gasto_operativo', badge: 'DG' }, { name: 'tipo_mantenimiento', badge: 'DG' },
                    { name: 'tipo_jornada', badge: 'DG' }, { name: 'estado_asistencia', badge: 'DG' },
                    { name: 'sk_fecha', badge: 'FK', dim: 'dim_fecha' }, { name: 'sk_tipo_costo', badge: 'FK', dim: 'dim_tipo_costo' },
                    { name: 'sk_sucursal', badge: 'FK', dim: 'dim_sucursal' }, { name: 'sk_vehiculo', badge: 'FK', dim: 'dim_vehiculo' },
                    { name: 'sk_empleado', badge: 'FK', dim: 'dim_empleado' },
                    { name: 'monto_bob', isMeasure: true }, { name: 'costo_repuestos_bob', isMeasure: true },
                    { name: 'costo_mano_obra_bob', isMeasure: true }, { name: 'liquido_pagable_bob', isMeasure: true },
                    { name: 'adelanto_entregado_bob', isMeasure: true }, { name: 'gasto_total_bob', isMeasure: true },
                    { name: 'saldo_a_rendir_bob', isMeasure: true }, { name: 'horas_trabajadas', isMeasure: true },
                    { name: 'horas_extra', isMeasure: true }, { name: 'ausencia_flag', isMeasure: true },
                    { name: 'fte_equivalente', isMeasure: true }, { name: 'registro_count', isMeasure: true },
                ]
            }
        };

        const DIMS = {
            dim_fecha: { attrs: [{ name: 'sk_fecha', badge: 'PK' }, { name: 'fecha', badge: 'NK' }, { name: 'anio' }, { name: 'trimestre' }, { name: 'mes' }, { name: 'semana' }, { name: 'dia' }, { name: 'nombre_mes' }, { name: 'fin_mes_flag' }] },
            dim_cliente: { attrs: [{ name: 'sk_cliente', badge: 'PK' }, { name: 'id_cliente_oltp', badge: 'NK' }, { name: 'id_entidad_oltp' }, { name: 'tipo_entidad' }, { name: 'segmento' }, { name: 'tipo_documento' }, { name: 'numero_documento' }, { name: 'nombre_razon_social' }, { name: 'ciudad' }, { name: 'estado' }, { name: 'fecha_alta' }] },
            dim_contrato: { attrs: [{ name: 'sk_contrato', badge: 'PK' }, { name: 'id_contrato_oltp', badge: 'NK' }, { name: 'nro_contrato' }, { name: 'forma_pago' }, { name: 'estado_contrato' }, { name: 'fecha_inicio' }, { name: 'fecha_fin' }] },
            dim_tarifa: { attrs: [{ name: 'sk_tarifa', badge: 'PK' }, { name: 'id_tarifa_detalle_oltp', badge: 'NK' }, { name: 'id_tarifario_oltp' }, { name: 'nombre_tarifario' }, { name: 'tipo_tarifario' }, { name: 'activo_tarifario' }, { name: 'vigente_desde' }, { name: 'vigente_hasta' }, { name: 'tipo_carga' }, { name: 'peso_desde_kg' }, { name: 'peso_hasta_kg' }, { name: 'precio_unitario_bob_lista' }, { name: 'id_sucursal_origen_ref' }, { name: 'id_sucursal_destino_ref' }] },
            dim_sucursal: { attrs: [{ name: 'sk_sucursal', badge: 'PK' }, { name: 'id_sucursal_oltp', badge: 'NK' }, { name: 'codigo' }, { name: 'ciudad' }, { name: 'activa' }] },
            dim_ruta: { attrs: [{ name: 'sk_ruta', badge: 'PK' }, { name: 'id_ruta_oltp', badge: 'NK' }, { name: 'codigo_ruta' }, { name: 'id_sucursal_origen' }, { name: 'id_sucursal_destino' }, { name: 'distancia_km' }] },
            dim_vehiculo: { attrs: [{ name: 'sk_vehiculo', badge: 'PK' }, { name: 'id_vehiculo_oltp', badge: 'NK' }, { name: 'placa' }, { name: 'capacidad_kg' }, { name: 'estado_vehiculo' }, { name: 'tipo_servicio' }, { name: 'id_flota_oltp' }, { name: 'id_sucursal_base_flota' }] },
            dim_conductor: { attrs: [{ name: 'sk_conductor', badge: 'PK' }, { name: 'id_conductor_oltp', badge: 'NK' }, { name: 'id_empleado_rrhh' }, { name: 'licencia_nro' }, { name: 'estado_conductor' }, { name: 'id_sucursal_base' }] },
            dim_estado_envio: { attrs: [{ name: 'sk_estado_envio', badge: 'PK' }, { name: 'id_estado_oltp', badge: 'NK' }, { name: 'codigo_estado' }, { name: 'es_final' }] },
            dim_empleado: { attrs: [{ name: 'sk_empleado', badge: 'PK' }, { name: 'id_empleado_oltp', badge: 'NK' }, { name: 'ci' }, { name: 'nombres_apellidos' }, { name: 'cargo' }, { name: 'id_sucursal_ref' }, { name: 'estado_laboral' }, { name: 'tipo_contrato' }, { name: 'salario_base_bob_contractual' }, { name: 'fecha_inicio_contrato' }, { name: 'fecha_fin_contrato' }, { name: 'estado_contrato' }] },
            dim_metodo_pago: { attrs: [{ name: 'sk_metodo_pago', badge: 'PK' }, { name: 'metodo_pago', badge: 'NK' }, { name: 'metodo_pago_desc' }] },
            dim_tipo_costo: { attrs: [{ name: 'sk_tipo_costo', badge: 'PK' }, { name: 'tipo_costo', badge: 'NK' }, { name: 'tipo_costo_desc' }] },
        };

        const POSITIONS = {
            fact_orden_servicio: { x: 1600, y: 750 }, fact_envio_tramo: { x: 2300, y: 1050 },
            fact_envio_sla: { x: 2050, y: 1650 }, fact_factura_detalle: { x: 1100, y: 1100 },
            fact_pago: { x: 1250, y: 750 }, fact_costo_total: { x: 1700, y: 1500 },
            dim_fecha: { x: 1700, y: 180 }, dim_cliente: { x: 580, y: 700 },
            dim_contrato: { x: 500, y: 1050 }, dim_tarifa: { x: 480, y: 1380 },
            dim_sucursal: { x: 1900, y: 2150 }, dim_ruta: { x: 2900, y: 1200 },
            dim_vehiculo: { x: 2950, y: 760 }, dim_conductor: { x: 3000, y: 1600 },
            dim_estado_envio: { x: 2550, y: 2000 }, dim_empleado: { x: 1450, y: 2150 },
            dim_metodo_pago: { x: 520, y: 1700 }, dim_tipo_costo: { x: 1000, y: 1800 },
        };

        /* mapa */
        const factToDims = {};
        Object.entries(FACTS).forEach(([factId, f]) => {
            factToDims[factId] = new Set(f.attrs.filter(a => a.badge === 'FK' && a.dim).map(a => a.dim));
        });

        const dimToFacts = {};
        Object.keys(DIMS).forEach(dimId => { dimToFacts[dimId] = new Set(); });
        Object.entries(factToDims).forEach(([factId, dims]) => {
            dims.forEach(dimId => {
                if (dimToFacts[dimId]) dimToFacts[dimId].add(factId);
            });
        });

        /* tabla factores */
        const strip = document.getElementById('fact-strip');
        const FACT_LABELS = {
            fact_orden_servicio: 'COMERCIAL', fact_envio_tramo: 'ENV. TRAMO',
            fact_envio_sla: 'ENV. SLA', fact_factura_detalle: 'FACTURA',
            fact_pago: 'PAGO', fact_costo_total: 'COSTOS',
        };

        Object.entries(FACTS).forEach(([id, f]) => {
            const dims = [...factToDims[id]];
            const tab = document.createElement('div');
            tab.className = 'fact-tab';
            tab.dataset.fact = id;
            tab.innerHTML = `
    <div class="fact-tab-accent" style="background:${f.color}"></div>
    <div class="fact-tab-inner">
      <div class="fact-tab-label" style="color:${f.color}">${FACT_LABELS[id]}</div>
      <div class="fact-tab-sub">${id}</div>
      <div class="fact-tab-meta">
        <span class="fact-tab-pill" style="background:${f.color}18;color:${f.color}">${dims.length} dims</span>
        <span class="fact-tab-pill" style="background:rgba(160,184,216,.08);color:#6a88b0">${f.attrs.filter(a => a.isMeasure).length} meds</span>
      </div>
    </div>
    <span class="fact-tab-chevron">▾</span>`;
            strip.appendChild(tab);
            tab.addEventListener('click', () => toggleFactPanel(id, tab));
        });

        /* panel factor */
        let openFactId = null;
        const panel = document.getElementById('fact-panel');
        const panelInner = document.getElementById('panel-inner');

        function toggleFactPanel(factId, tabEl) {
            const isOpen = openFactId === factId && panel.classList.contains('open');
            closePanel();
            if (!isOpen) {
                openFactId = factId;
                tabEl.classList.add('open', 'active');
                buildPanel(factId);
                panel.classList.add('open');
                updateCanvasTop();
                applyFactFilter(factId);
            } else {
                document.getElementById('btn-all').classList.add('active');
                clearHighlight();
            }
        }

        function closePanel() {
            panel.classList.remove('open');
            openFactId = null;
            document.querySelectorAll('.fact-tab').forEach(t => t.classList.remove('open', 'active'));
            updateCanvasTop();
        }

        function buildPanel(factId) {
            const f = FACTS[factId];
            const color = f.color;
            const dims = [...factToDims[factId]];
            panelInner.innerHTML = '';

            const mainBlock = document.createElement('div');
            mainBlock.className = 'panel-fact-block';
            mainBlock.style.borderColor = color + '55';
            mainBlock.style.background = `linear-gradient(145deg,${color}10,${color}06)`;

            const fks = f.attrs.filter(a => a.badge === 'FK');
            const dgs = f.attrs.filter(a => a.badge === 'DG');
            const meas = f.attrs.filter(a => a.isMeasure);

            mainBlock.innerHTML = `
    <div class="panel-fact-header" style="border-color:${color}30;background:${color}12">
      <span class="panel-fact-icon" style="color:${color}">◆ HECHO</span>
      <span class="panel-fact-name">${factId}</span>
      <span class="panel-fact-dm" style="background:${color}20;color:${color}">${f.datamart}</span>
    </div>
    <div class="panel-attrs">
      <div style="padding:4px 12px 2px;font-size:8px;color:${color};letter-spacing:.6px;font-weight:700;opacity:.7">DEGENERATIVAS (${dgs.length})</div>
      ${dgs.map(a => `<div class="panel-attr"><span class="panel-attr-badge badge-DG">DG</span><span class="panel-attr-name">${a.name}</span></div>`).join('')}
      <div style="padding:6px 12px 2px;font-size:8px;color:${color};letter-spacing:.6px;font-weight:700;opacity:.7">FOREIGN KEYS (${fks.length})</div>
      ${fks.map(a => `<div class="panel-attr"><span class="panel-attr-badge badge-FK" title="→ ${a.dim}">FK</span><span class="panel-attr-name">${a.name}</span><span class="panel-attr-dim">→ ${a.dim}</span></div>`).join('')}
      <div style="padding:6px 12px 2px;font-size:8px;color:${color};letter-spacing:.6px;font-weight:700;opacity:.7">MÉTRICAS (${meas.length})</div>
      ${meas.map(a => `<div class="panel-attr"><span class="panel-attr-name measure">⊕ ${a.name}</span></div>`).join('')}
    </div>`;
            panelInner.appendChild(mainBlock);

            dims.forEach(dimId => {
                const d = DIMS[dimId];
                if (!d) return;
                const block = document.createElement('div');
                block.className = 'panel-fact-block';
                block.style.borderColor = `#1e3a5f`;
                block.style.background = `#0a1628`;

                const connFks = fks.filter(a => a.dim === dimId);

                block.innerHTML = `
      <div class="panel-fact-header" style="border-color:#1e3050;background:#0d1a30">
        <span class="panel-fact-icon" style="color:#64748b">■ DIM</span>
        <span class="panel-fact-name" style="font-size:10px">${dimId}</span>
        <span class="panel-fact-dm" style="background:${color}18;color:${color}">${connFks.length} FK</span>
      </div>
      <div class="panel-attrs">
        <div style="padding:4px 12px 2px;font-size:8px;color:#3e506e;letter-spacing:.6px;font-weight:700">CONEXIÓN DESDE HECHO</div>
        ${connFks.map(a => `<div class="panel-attr"><span class="panel-attr-badge badge-FK" style="background:${color}20;color:${color}">FK</span><span class="panel-attr-name" style="color:${color};opacity:.9">${a.name}</span></div>`).join('')}
        <div style="padding:6px 12px 2px;font-size:8px;color:#3e506e;letter-spacing:.6px;font-weight:700">ATRIBUTOS</div>
        ${d.attrs.map(a => {
                    let bdg = '';
                    if (a.badge === 'PK') bdg = `<span class="panel-attr-badge" style="background:rgba(245,158,11,.2);color:#f59e0b">PK</span>`;
                    else if (a.badge === 'NK') bdg = `<span class="panel-attr-badge" style="background:rgba(34,197,94,.15);color:#22c55e">NK</span>`;
                    const cls = a.badge === 'PK' ? 'pk' : '';
                    return `<div class="panel-attr">${bdg}<span class="panel-attr-name ${cls}">${a.name}</span></div>`;
                }).join('')}
      </div>`;
                panelInner.appendChild(block);
            });
        }

        function updateCanvasTop() {
            const headerH = document.getElementById('header').offsetHeight;
            document.getElementById('canvas-wrap').style.top = headerH + 'px';
            document.documentElement.style.setProperty('--header-h', headerH + 'px');
            document.documentElement.style.setProperty('--canvas-top', headerH + 'px');
        }

        /* canvas cards */
        const canvas = document.getElementById('canvas');
        const svg = document.getElementById('lines-svg');
        const tooltip = document.getElementById('tooltip');

        (function buildStars() {
            const s = document.getElementById('stars');
            for (let i = 0; i < 200; i++) {
                const d = document.createElement('div');
                const big = Math.random() < .06;
                d.style.cssText = `position:absolute;border-radius:50%;background:#fff;
      width:${big ? 2 : 1}px;height:${big ? 2 : 1}px;
      opacity:${(.03 + Math.random() * .12).toFixed(2)};
      top:${(Math.random() * 100).toFixed(1)}%;left:${(Math.random() * 100).toFixed(1)}%`;
                s.appendChild(d);
            }
        })();

        function makeCard(id, data, isFact, color) {
            const pos = POSITIONS[id];
            const el = document.createElement('div');
            el.className = 'card ' + (isFact ? 'fact' : 'dim');
            el.id = 'card-' + id;
            el.dataset.id = id;

            if (isFact) {
                el.style.cssText = `left:${pos.x}px;top:${pos.y}px;
      border-color:${color}55;
      background:linear-gradient(145deg,${color}14,${color}06);`;
                el.classList.add('expanded');
            } else {
                el.style.cssText = `left:${pos.x}px;top:${pos.y}px;`;
            }

            const hdr = document.createElement('div');
            hdr.className = 'card-header';
            const dmLabel = isFact ? `<span class="dm-badge" style="background:${color}22;color:${color}">${data.datamart}</span>` : '';
            hdr.innerHTML = `
    <div class="card-type" style="color:${isFact ? color : '#4a6080'}">${isFact ? '◆ HECHO' : '■ DIM'}</div>
    <div class="card-name">${id}${dmLabel}</div>
    <span class="toggle-icon">▾</span>`;
            hdr.addEventListener('click', () => el.classList.toggle('expanded'));
            el.appendChild(hdr);

            const attrList = document.createElement('div');
            attrList.className = 'card-attrs';
            data.attrs.forEach(a => {
                const row = document.createElement('div');
                row.className = 'attr-item';
                let bHtml = '';
                if (a.badge) {
                    bHtml = `<span class="attr-badge badge-${a.badge.toLowerCase()}"${a.dim ? ` data-target="${a.dim}"` : ''}>${a.badge}</span>`;
                }
                const nc = a.isMeasure ? 'attr-name is-measure' : (a.badge === 'PK' ? 'attr-name is-pk' : 'attr-name');
                row.innerHTML = bHtml + `<span class="${nc}">${a.name}</span>`;

                if (a.badge === 'FK' && a.dim) {
                    const badge = row.querySelector('.attr-badge');
                    badge.addEventListener('mouseenter', e => {
                        showTooltip(e, `<strong>FK → ${a.dim}</strong>${a.name}`);
                        highlightRelation(id, a.dim);
                    });
                    badge.addEventListener('mousemove', moveTooltip);
                    badge.addEventListener('mouseleave', () => {
                        hideTooltip();
                        // Restore card-level highlight when leaving the badge
                        highlightCard(id);
                    });
                }
                attrList.appendChild(row);
            });
            el.appendChild(attrList);

            el.addEventListener('mouseenter', () => highlightCard(id));
            el.addEventListener('mouseleave', () => clearHighlight());

            canvas.appendChild(el);
            return el;
        }

        Object.entries(FACTS).forEach(([id, d]) => makeCard(id, d, true, d.color));
        Object.entries(DIMS).forEach(([id, d]) => makeCard(id, d, false, null));

        /* ══════════════════════════════════════
           RELATIONS & LINES
        ══════════════════════════════════════ */
        const RELATIONS = [];
        Object.entries(factToDims).forEach(([factId, dimsSet]) => {
            dimsSet.forEach(dimId => {
                RELATIONS.push({ from: factId, to: dimId, factId });
            });
        });

        function cardCenter(id) {
            const pos = POSITIONS[id];
            const el = document.getElementById('card-' + id);
            const w = el ? el.offsetWidth : 240;
            const h = el ? el.offsetHeight : 50;
            return { x: pos.x + w / 2, y: pos.y + h / 2 };
        }

        function drawLines() {
            svg.innerHTML = '';
            const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
            const filter = document.createElementNS('http://www.w3.org/2000/svg', 'filter');
            filter.setAttribute('id', 'glow');
            filter.innerHTML = `<feGaussianBlur stdDeviation="3" result="blur"/>
    <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>`;
            defs.appendChild(filter);
            svg.appendChild(defs);

            RELATIONS.forEach(rel => {
                const fc = cardCenter(rel.from), tc = cardCenter(rel.to);
                const fc2 = FACTS[rel.factId].color;
                const mx = (fc.x + tc.x) / 2, my = (fc.y + tc.y) / 2 - 50;
                const d = `M ${fc.x} ${fc.y} Q ${mx} ${my} ${tc.x} ${tc.y}`;
                const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
                path.setAttribute('d', d);
                path.setAttribute('class', 'rel-line');
                path.setAttribute('data-from', rel.from);
                path.setAttribute('data-to', rel.to);
                path.setAttribute('data-fact', rel.factId);
                path.setAttribute('data-color', fc2);
                path.style.stroke = fc2 + '40';
                path.addEventListener('mouseenter', e => {
                    path.style.stroke = fc2;
                    path.style.filter = 'url(#glow)';
                    path.style.strokeDasharray = 'none';
                    path.style.strokeWidth = '3';
                    showTooltip(e, `<strong>${rel.from}</strong>→ ${rel.to}`);
                    highlightRelation(rel.from, rel.to);
                });
                path.addEventListener('mousemove', moveTooltip);
                path.addEventListener('mouseleave', () => {
                    path.style.stroke = fc2 + '40';
                    path.style.filter = '';
                    path.style.strokeDasharray = '6 4';
                    path.style.strokeWidth = '1.5';
                    hideTooltip();
                    clearHighlight();
                });
                svg.appendChild(path);
            });
        }
        setTimeout(drawLines, 120);

        /* ══════════════════════════════════════
           HIGHLIGHT  —  the key fix
        ══════════════════════════════════════ */

        /**
         * highlightCard(cardId)
         * - If it's a FACT  → dim everything EXCEPT that fact + its related dims
         * - If it's a DIM   → dim everything EXCEPT that dim + facts that reference it
         */
        function highlightCard(cardId) {
            let activeFacts = new Set();
            let activeDims = new Set();

            if (FACTS[cardId]) {
                // Hovering a fact table
                activeFacts.add(cardId);
                factToDims[cardId].forEach(d => activeDims.add(d));
            } else if (DIMS[cardId]) {
                // Hovering a dimension table
                activeDims.add(cardId);
                dimToFacts[cardId].forEach(f => activeFacts.add(f));
            }

            // Apply dimming to cards
            document.querySelectorAll('.card.fact').forEach(c => {
                c.classList.toggle('dimmed', !activeFacts.has(c.dataset.id));
            });
            document.querySelectorAll('.card.dim').forEach(c => {
                c.classList.toggle('dimmed', !activeDims.has(c.dataset.id));
            });

            // Apply dimming to lines
            svg.querySelectorAll('.rel-line').forEach(line => {
                const lineActive = activeFacts.has(line.dataset.from) && activeDims.has(line.dataset.to);
                const col = line.dataset.color;
                line.style.stroke = lineActive ? col : col + '15';
                line.style.strokeDasharray = lineActive ? 'none' : '6 4';
                line.style.strokeWidth = lineActive ? '2.5' : '1.5';
                line.style.filter = lineActive ? 'url(#glow)' : '';
            });
        }

        /**
         * highlightRelation(fromId, toId)
         * Used when hovering an FK badge or a line — shows exactly one connection.
         */
        function highlightRelation(fromId, toId) {
            document.querySelectorAll('.card').forEach(c => {
                c.classList.toggle('dimmed', c.dataset.id !== fromId && c.dataset.id !== toId);
            });
            svg.querySelectorAll('.rel-line').forEach(line => {
                const active = line.dataset.from === fromId && line.dataset.to === toId;
                const col = line.dataset.color;
                line.style.stroke = active ? col : col + '15';
                line.style.strokeDasharray = active ? 'none' : '6 4';
                line.style.strokeWidth = active ? '3' : '1.5';
                line.style.filter = active ? 'url(#glow)' : '';
            });
        }

        /** Restore everything to default state */
        function clearHighlight() {
            document.querySelectorAll('.card').forEach(c => c.classList.remove('dimmed'));
            svg.querySelectorAll('.rel-line').forEach(line => {
                const col = line.dataset.color;
                line.style.stroke = col + '40';
                line.style.strokeDasharray = '6 4';
                line.style.strokeWidth = '1.5';
                line.style.filter = '';
            });
        }

        function applyFactFilter(factId) {
            const relDims = factToDims[factId];
            document.querySelectorAll('.card.fact').forEach(c => c.classList.toggle('dimmed', c.dataset.id !== factId));
            document.querySelectorAll('.card.dim').forEach(c => c.classList.toggle('dimmed', !relDims.has(c.dataset.id)));
            svg.querySelectorAll('.rel-line').forEach(line => {
                const active = line.dataset.fact === factId;
                const col = line.dataset.color;
                line.style.stroke = active ? col : col + '18';
                line.style.strokeDasharray = active ? 'none' : '6 4';
                line.style.strokeWidth = active ? '2.5' : '1.5';
                line.style.filter = active ? 'url(#glow)' : '';
            });
        }

        /* TOOLTIP */
        function showTooltip(e, html) { tooltip.innerHTML = html; tooltip.classList.add('show'); moveTooltip(e); }
        function moveTooltip(e) { tooltip.style.left = (e.clientX + 14) + 'px'; tooltip.style.top = (e.clientY - 8) + 'px'; }
        function hideTooltip() { tooltip.classList.remove('show'); }

        /* ══════════════════════════════════════
           PAN & ZOOM
        ══════════════════════════════════════ */
        const wrap = document.getElementById('canvas-wrap');
        let scale = 0.32, tx = 0, ty = 0, isDragging = false, startX, startY, startTx, startTy;
        function applyTransform() { canvas.style.transform = `translate(${tx}px,${ty}px) scale(${scale})`; }
        function centerView() {
            const vw = wrap.clientWidth, vh = wrap.clientHeight;
            tx = (vw - 4200 * scale) / 2;
            ty = (vh - 3200 * scale) / 2;
            applyTransform();
        }
        centerView();

        wrap.addEventListener('mousedown', e => {
            if (e.target.closest('.card')) return;
            isDragging = true; startX = e.clientX; startY = e.clientY; startTx = tx; startTy = ty;
            wrap.classList.add('grabbing');
        });
        window.addEventListener('mousemove', e => {
            if (!isDragging) return;
            tx = startTx + e.clientX - startX;
            ty = startTy + e.clientY - startY;
            applyTransform();
        });
        window.addEventListener('mouseup', () => { isDragging = false; wrap.classList.remove('grabbing'); });
        wrap.addEventListener('wheel', e => {
            e.preventDefault();
            const delta = e.deltaY < 0 ? 1.08 : 0.93;
            const rect = wrap.getBoundingClientRect();
            const mx = e.clientX - rect.left, my = e.clientY - rect.top;
            tx = mx - (mx - tx) * delta;
            ty = my - (my - ty) * delta;
            scale = Math.max(.1, Math.min(2.5, scale * delta));
            applyTransform();
        }, { passive: false });

        let lastTX, lastTY;
        wrap.addEventListener('touchstart', e => { lastTX = e.touches[0].clientX; lastTY = e.touches[0].clientY; });
        wrap.addEventListener('touchmove', e => {
            e.preventDefault();
            tx += e.touches[0].clientX - lastTX;
            ty += e.touches[0].clientY - lastTY;
            lastTX = e.touches[0].clientX;
            lastTY = e.touches[0].clientY;
            applyTransform();
        }, { passive: false });

        /* ══════════════════════════════════════
           HEADER CONTROLS
        ══════════════════════════════════════ */
        document.getElementById('btn-all').addEventListener('click', () => {
            closePanel();
            document.getElementById('btn-all').classList.add('active');
            clearHighlight();
        });
        document.getElementById('btn-expand-all').addEventListener('click', () => {
            document.querySelectorAll('.card.fact').forEach(c => c.classList.add('expanded'));
            setTimeout(drawLines, 50);
        });
        document.getElementById('btn-collapse-all').addEventListener('click', () => {
            document.querySelectorAll('.card').forEach(c => c.classList.remove('expanded'));
            closePanel();
            clearHighlight();
            setTimeout(drawLines, 50);
        });

        const resizeObs = new ResizeObserver(() => drawLines());
        document.querySelectorAll('.card').forEach(c => resizeObs.observe(c));

        setTimeout(() => { updateCanvasTop(); drawLines(); }, 50);
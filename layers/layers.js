var wms_layers = [];

var lyr_Ortofoto202425cmRGBComunitatValenciana_0 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://terramapas.icv.gva.es/0202_2024CVAL0025",
                              attributions: ' ',
                              params: {
                                "LAYERS": "2024CVAL0025_RGB",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'Ortofoto 2024 25cm. RGB Comunitat Valenciana',
                            popuplayertitle: 'Ortofoto 2024 25cm. RGB Comunitat Valenciana',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_Ortofoto202425cmRGBComunitatValenciana_0, 0]);
var lyr_ServicioWMSWFSdelNomencltorToponmicValencidelaComunitatValenciana_1 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://terramapas.icv.gva.es/0103_NTV",
                              attributions: ' ',
                              params: {
                                "LAYERS": "OWS_0103_NTV",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'Servicio WMS/WFS del Nomenclàtor Toponímic Valencià de la Comunitat Valenciana',
                            popuplayertitle: 'Servicio WMS/WFS del Nomenclàtor Toponímic Valencià de la Comunitat Valenciana',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_ServicioWMSWFSdelNomencltorToponmicValencidelaComunitatValenciana_1, 0]);
var format_MEDIDASES03139_MED_2024_2 = new ol.format.GeoJSON();
var features_MEDIDASES03139_MED_2024_2 = format_MEDIDASES03139_MED_2024_2.readFeatures(json_MEDIDASES03139_MED_2024_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MEDIDASES03139_MED_2024_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MEDIDASES03139_MED_2024_2.addFeatures(features_MEDIDASES03139_MED_2024_2);
var lyr_MEDIDASES03139_MED_2024_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MEDIDASES03139_MED_2024_2, 
                style: style_MEDIDASES03139_MED_2024_2,
                popuplayertitle: 'MEDIDAS-ES03139_MED_2024',
                interactive: true,
    title: 'MEDIDAS-ES03139_MED_2024<br />\
    <img src="styles/legend/MEDIDASES03139_MED_2024_2_0.png" /> Creación de aparcamientos disuasorios permeables<br />\
    <img src="styles/legend/MEDIDASES03139_MED_2024_2_1.png" /> Creación de zonas verdes urbanas<br />\
    <img src="styles/legend/MEDIDASES03139_MED_2024_2_2.png" /> Implantación de arbolado en vías urbanas<br />\
    <img src="styles/legend/MEDIDASES03139_MED_2024_2_3.png" /> Mantenimiento y mejora de vegetación existente en viales<br />\
    <img src="styles/legend/MEDIDASES03139_MED_2024_2_4.png" /> Mantenimiento y mejora de zonas ajardinadas<br />\
    <img src="styles/legend/MEDIDASES03139_MED_2024_2_5.png" /> Restauración de cauces en entornos urbanos<br />\
    <img src="styles/legend/MEDIDASES03139_MED_2024_2_6.png" /> Restauración, mantenimiento y conservación de espacios dunares<br />\
    <img src="styles/legend/MEDIDASES03139_MED_2024_2_7.png" /> Trabajos de mejora de biodiversidad<br />\
    <img src="styles/legend/MEDIDASES03139_MED_2024_2_8.png" /> <br />' });
var format_PERIMETROZEUES03139_ZEU_B1_2024_3 = new ol.format.GeoJSON();
var features_PERIMETROZEUES03139_ZEU_B1_2024_3 = format_PERIMETROZEUES03139_ZEU_B1_2024_3.readFeatures(json_PERIMETROZEUES03139_ZEU_B1_2024_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PERIMETROZEUES03139_ZEU_B1_2024_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PERIMETROZEUES03139_ZEU_B1_2024_3.addFeatures(features_PERIMETROZEUES03139_ZEU_B1_2024_3);
var lyr_PERIMETROZEUES03139_ZEU_B1_2024_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PERIMETROZEUES03139_ZEU_B1_2024_3, 
                style: style_PERIMETROZEUES03139_ZEU_B1_2024_3,
                popuplayertitle: 'PERIMETRO-ZEU-ES03139_ZEU_B1_2024',
                interactive: true,
                title: '<img src="styles/legend/PERIMETROZEUES03139_ZEU_B1_2024_3.png" /> PERIMETRO-ZEU-ES03139_ZEU_B1_2024'
            });

lyr_Ortofoto202425cmRGBComunitatValenciana_0.setVisible(true);lyr_ServicioWMSWFSdelNomencltorToponmicValencidelaComunitatValenciana_1.setVisible(true);lyr_MEDIDASES03139_MED_2024_2.setVisible(true);lyr_PERIMETROZEUES03139_ZEU_B1_2024_3.setVisible(true);
var layersList = [lyr_Ortofoto202425cmRGBComunitatValenciana_0,lyr_ServicioWMSWFSdelNomencltorToponmicValencidelaComunitatValenciana_1,lyr_MEDIDASES03139_MED_2024_2,lyr_PERIMETROZEUES03139_ZEU_B1_2024_3];
lyr_MEDIDASES03139_MED_2024_2.set('fieldAliases', {'fid': 'fid', 'COD_INE': 'COD_INE', 'NOM_MUN': 'NOM_MUN', 'measure_id': 'measure_id', 'measure_na': 'measure_na', 'superficie': 'superficie', 'mc_porc': 'mc_porc', 'area': 'area', 'OBJETIVO': 'OBJETIVO', 'ESTADO': 'ESTADO', 'PARC_CAT': 'PARC_CAT', 'FECHA_INIC': 'FECHA_INIC', 'FECHA_FIN': 'FECHA_FIN', 'FECHA_DAT': 'FECHA_DAT', 'FECHA_GEN': 'FECHA_GEN', 'VALID_TOP': 'VALID_TOP', });
lyr_PERIMETROZEUES03139_ZEU_B1_2024_3.set('fieldAliases', {'fid': 'fid', 'COD_INE': 'COD_INE', 'NOM_MUN': 'NOM_MUN', 'TIPO_ZEU': 'TIPO_ZEU', 'CRIT_DELIM': 'CRIT_DELIM', 'AREA_ZEU': 'AREA_ZEU', 'UEA_ID': 'UEA_ID', 'LAU_ID': 'LAU_ID', 'area_UGS': 'area_UGS', 'area_TCC': 'area_TCC', 'FECHA_DAT': 'FECHA_DAT', 'FECHA_GEN': 'FECHA_GEN', 'VALID_TOP': 'VALID_TOP', });
lyr_MEDIDASES03139_MED_2024_2.set('fieldImages', {'fid': 'TextEdit', 'COD_INE': 'TextEdit', 'NOM_MUN': 'TextEdit', 'measure_id': 'TextEdit', 'measure_na': 'TextEdit', 'superficie': 'TextEdit', 'mc_porc': 'TextEdit', 'area': 'TextEdit', 'OBJETIVO': 'TextEdit', 'ESTADO': 'TextEdit', 'PARC_CAT': 'TextEdit', 'FECHA_INIC': 'DateTime', 'FECHA_FIN': 'DateTime', 'FECHA_DAT': 'DateTime', 'FECHA_GEN': 'DateTime', 'VALID_TOP': 'TextEdit', });
lyr_PERIMETROZEUES03139_ZEU_B1_2024_3.set('fieldImages', {'fid': 'TextEdit', 'COD_INE': 'TextEdit', 'NOM_MUN': 'TextEdit', 'TIPO_ZEU': 'TextEdit', 'CRIT_DELIM': 'TextEdit', 'AREA_ZEU': 'TextEdit', 'UEA_ID': 'TextEdit', 'LAU_ID': 'TextEdit', 'area_UGS': 'TextEdit', 'area_TCC': 'TextEdit', 'FECHA_DAT': 'DateTime', 'FECHA_GEN': 'DateTime', 'VALID_TOP': 'TextEdit', });
lyr_MEDIDASES03139_MED_2024_2.set('fieldLabels', {'fid': 'inline label - always visible', 'COD_INE': 'inline label - always visible', 'NOM_MUN': 'inline label - always visible', 'measure_id': 'inline label - always visible', 'measure_na': 'inline label - always visible', 'superficie': 'inline label - always visible', 'mc_porc': 'inline label - always visible', 'area': 'inline label - always visible', 'OBJETIVO': 'inline label - always visible', 'ESTADO': 'inline label - always visible', 'PARC_CAT': 'inline label - always visible', 'FECHA_INIC': 'inline label - always visible', 'FECHA_FIN': 'inline label - always visible', 'FECHA_DAT': 'inline label - always visible', 'FECHA_GEN': 'inline label - always visible', 'VALID_TOP': 'inline label - always visible', });
lyr_PERIMETROZEUES03139_ZEU_B1_2024_3.set('fieldLabels', {'fid': 'inline label - always visible', 'COD_INE': 'inline label - always visible', 'NOM_MUN': 'inline label - always visible', 'TIPO_ZEU': 'inline label - always visible', 'CRIT_DELIM': 'inline label - always visible', 'AREA_ZEU': 'inline label - always visible', 'UEA_ID': 'inline label - always visible', 'LAU_ID': 'inline label - always visible', 'area_UGS': 'inline label - always visible', 'area_TCC': 'inline label - always visible', 'FECHA_DAT': 'inline label - always visible', 'FECHA_GEN': 'inline label - always visible', 'VALID_TOP': 'inline label - always visible', });
lyr_PERIMETROZEUES03139_ZEU_B1_2024_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
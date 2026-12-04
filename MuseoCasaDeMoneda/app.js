/* ===== IMÁGENES: pega la dirección de la foto entre las comillas. a = anverso (frente), r = reverso (al revés). Si lo dejas vacío se usa el dibujo. ===== */
const CARPETA = "assets/"; // carpeta de tus imágenes, relativa a este HTML
const IMAGENES = {
  moneda_colonial_1810: { a: "monedas/1.png", r: "monedas/1.2.png" },
  medio_peso_1868: { a: "monedas/19.png", r: "monedas/19.2.png" },
  la_pelucona_carlos_iii_1789: { a: "monedas/18.png", r: "monedas/18.2.png" },
  dos_reales_cartagena_1812: { a: "monedas/2.png", r: "monedas/2.2.png" },
  real_cundinamarca_la_china_1813: {
    a: "monedas/12.png",
    r: "monedas/12.2.png",
  },
  ocho_reales_provincias_unidas_1819: {
    a: "monedas/17.png",
    r: "monedas/17.png",
  },
  ocho_reales_republica_1820: { a: "monedas/16.png", r: "monedas/16.2.png" },
  cuarto_real_nueva_granada_1839: {
    a: "monedas/11.png",
    r: "monedas/11.2.png",
  },
  diez_pesos_oro_el_condor_1858: { a: "monedas/8.png", r: "monedas/8.2.png" },
  ficha_1_tarro_la_amalia: { a: "monedas/7.png", r: "monedas/7.2.png" },
  cincuenta_centavos_la_cocobola_1887: {
    a: "monedas/5.2.png",
    r: "monedas/5.png",
  },
  cincuenta_centavos_cristobal_colon_1892: {
    a: "monedas/15.png",
    r: "monedas/15.2.png",
  },
  billete_1000_pesos_banco_nacional_1895: {
    a: "billetes/10.jpg",
    r: "billetes/10.2.jpg",
  },
  cinco_centavos_lazareto_1921: { a: "monedas/6.png", r: "monedas/6.2.png" },
  billete_5_pesos_oro_resellado_1923: {
    a: "billetes/9.jpg",
    r: "billetes/9.2.jpg",
  },

  billete_1000_gaitan_2006: {
    a: "billetes/Billete_1.000_Gaitán.png",
    r: "billetes/Billete_1.000_Gaitán_Reverso.png",
  },
  billete_1_peso_oro_1974: {
    a: "billetes/Billete_1_Peso.png",
    r: "billetes/Billete_1_Peso_Reverso.png",
  },
  billete_medio_peso_oro_narino: {
    a: "billetes/Billete_Medio_Peso.png",
    r: "billetes/Billete_Medio_Peso_Reverso.png",
  },
  billete_20000_garavito_2009: {
    a: "billetes/Billete_20.000_Garavito.png",
    r: "billetes/Billete_20.000_Garavito_Reverso.png",
  },
  billete_5000_silva_2013: {
    a: "billetes/Billete_5.000_Silva.png",
    r: "billetes/Billete_5.000_Silva_Reverso.png",
  },
  billete_500_peso_oro_santander_1984: {
    a: "billetes/Billete_500_Santander.png",
    r: "billetes/Billete_500_Santander_Reverso.png",
  },
  billete_10000_pola_2007: {
    a: "billetes/Billete_10.000_Policarpa.png",
    r: "billetes/Billete_10.000_Policarpa_Reverso.png",
  },
  billete_1000_bolivar_1995: {
    a: "billetes/Billete_1.000_Bolívar.png",
    r: "billetes/Billete_1.000_Bolívar_Reverso.png",
  },
  billete_2_pesos_oro_pola_1976: {
    a: "billetes/billete_2_pesos_oro.jpg",
    r: "billetes/billete_2_pesos_oro_Reverso.jpg",
  },
  billete_5_pesos_oro_cordova_1977: {
    a: "billetes/billete_5_pesos_oro.jpg",
    r: "billetes/billete_5_pesos_oro_Reverso.jpg",
  },
  billete_10000_pesos_oro_indigena_fauna: {
    a: "billetes/Billete_10.000_Embera.png",
    r: "billetes/Billete_10.000_Embera_Reverso.png",
  },
  billete_20_pesos_oro_caldas: {
    a: "billetes/billete_20_pesos_el_sabio_jose.jpg",
    r: "billetes/billete_20_pesos_el_sabio_jose_Reverso.jpg",
  },
  billete_50_pesos_oro_camilo_torres_1973: {
    a: "billetes/Billete_50_pesos_oro_Camilo.jpg",
    r: "billetes/Billete_50_pesos_oro_Camilo_Reverso.jpg",
  },
  billete_50000_jorge_isaacs_1996: {
    a: "billetes/Billete_50.000_Isaacs.png",
    r: "billetes/Billete_50.000_Isaacs_Reverso.png",
  },
  billete_100_pesos_oro_santander: {
    a: "billetes/Billete_100_pesos_oro_Nariño.jpg",
    r: "billetes/Billete_100_pesos_oro_Nariño_Reverso.jpg",
  },
  billete_200_pesos_oro_mutis_1991: {
    a: "billetes/Billete_200_pesos_oro_Jose.jpg",
    r: "billetes/Billete_200_pesos_oro_Jose_Reverso.jpg",
  },
  billete_2000_pesos_oro_historica: {
    a: "billetes/billete_2000_pesos_oro_Simoncin.jpg",
    r: "billetes/billete_2000_pesos_oro_Simoncin_Reverso.jpg",
  },
  billete_5000_pesos_oro_historica: {
    a: "billetes/billete_5000_pesos_oro_Rafael_nuñez.jpg",
    r: "billetes/billete_5000_pesos_oro_Rafael_nuñez_Reverso.jpg",
  },
  billete_50000_gabo_2016: {
    a: "billetes/Billete_50000_pesos_Gabriel.jpg",
    r: "billetes/Billete_50000_pesos_Gabriel_Reverso.jpg",
  },
  billete_2000_debora_arango_2016: {
    a: "billetes/Billete_de_2.000_Pesos_Débora_Arango_y_Caño_Cristales.jpg",
    r: "billetes/Billete_de_2.000_Pesos_Débora_Arango_y_Caño_Cristales_Reverso.jpg",
  },
  billete_2000_pesos_oro_anterior: {
    a: "billetes/Billete_de_2.000_Pesos_Santander.jpg",
    r: "billetes/Billete_de_2.000_Pesos_Santander_Reverso.jpg",
  },
  billete_10000_virginia_gutierrez_2016: {
    a: "billetes/Billete_de_10.000_Pesos_Virginia_Gutiérrez_de_Pineda.jpg",
    r: "billetes/Billete_de_10.000_Pesos_Virginia_Gutiérrez_de_Pineda_Reverso.jpg",
  },
  billete_20000_lopez_michelsen_2016: {
    a: "billetes/Billete_de_20.000_Pesos_Alfonso_López_Michelsen.jpg",
    r: "billetes/Billete_de_20.000_Pesos_Alfonso_López_Michelsen_Reverso.jpg",
  },
  moneda_1000_pesos_1996: { a: "monedas/1.2.png", r: "monedas/1.png" },
  moneda_5_pesos_oro_1924: { a: "monedas/20.png", r: "monedas/20.2.png" },
  moneda_50_centavos_1956: { a: "monedas/21.png", r: "monedas/21.2.png" },
  moneda_500_pesos_2010: { a: "monedas/10.2.png", r: "monedas/10.png" },
  moneda_5000_catedral_antioquia_2015: {
    a: "monedas/4.png",
    r: "monedas/4.2.png",
  },
  moneda_10_pesos_san_andres_cordoba_1985: {
    a: "monedas/22.png",
    r: "monedas/22.2.png",
  },
  moneda_20000_carriel_antioqueno_2024: {
    a: "monedas/13.png",
    r: "monedas/13.2.png",
  },
  moneda_50_pesos_1999: { a: "monedas/25.png", r: "monedas/25.2.png" },
  moneda_10000_pola_2012: { a: "monedas/23.2.png", r: "monedas/23.png" },
  moneda_bicentenario_independencia_2019: {
    a: "monedas/24.png",
    r: "monedas/24.2.png",
  },
  moneda_20000_centenario_banco_2023: {
    a: "monedas/26.png",
    r: "monedas/26.2.png",
  },
  moneda_20000_500_anos_santa_marta_2025: {
    a: "monedas/27.png",
    r: "monedas/27.2.png",
  },
  moneda_200_pesos_2005: { a: "monedas/28.png", r: "monedas/28.2.png" },
  // ===== ÍTEMS 52 A 101 =====
  moneda_1_centavo_cuproniquel_1918: {
    a: "monedasNew/1_Centavo_—_Libertad_en_Cuproníquel_(1918–1948)_Anverso.png",
    r: "monedasNew/1_Centavo_—_Libertad_en_Cuproníquel_(1918–1948)_Reverso.png",
  },
  moneda_1_decimo_real_nueva_granada_1847: {
    a: "monedasNew/1_Décimo_de_Real_—_Cobre_de_la_Nueva_Granada_(1847–1848)_Anverso.png",
    r: "monedasNew/1_Décimo_de_Real_—_Cobre_de_la_Nueva_Granada_(1847–1848)_Reverso.png",
  },
  moneda_1_escudo_oro_gran_colombia_1823: {
    a: "monedasNew/1_Escudo_de_Oro_—_Gran_Colombia_(1823–1836)_anverso.png",
    r: "monedasNew/1_Escudo_de_Oro_—_Gran_Colombia_(1823–1836)_reverso.png",
  },
  moneda_1_peso_plata_pinilla_1956: {
    // NOTA: Falta el archivo _Anverso.png en monedasNew; se usa _Reverso.png provisionalmente
    a: "monedasNew/1_Peso_de_Plata_«El_Peso_de_Pinilla»_—_Bicentenario_Casa_de_Moneda_(1956)_Reverso.png",
    r: "monedasNew/1_Peso_de_Plata_«El_Peso_de_Pinilla»_—_Bicentenario_Casa_de_Moneda_(1956)_Reverso.png",
  },
  moneda_1_peso_plata_eeuu_colombia_1862: {
    // Reutiliza monedas/19.png (Medio Peso / 1 Peso Estados Unidos de Colombia) ya que no está en monedasNew
    a: "monedas/19.png",
    r: "monedas/19.2.png",
  },
  moneda_1_peso_decagonal_bolivar_1967: {
    a: "monedasNew/1_Peso_Decagonal_—_Simón_Bolívar_(1967)_Anverso.png",
    r: "monedasNew/1_Peso_Decagonal_—_Simón_Bolívar_(1967)_Reverso.png",
  },
  moneda_1000_biodiversidad_tortuga_2012: {
    a: "monedasNew/1.000_Pesos_Biodiversidad_—_Tortuga_Caguama_(2012–presente)_Anverso.png",
    r: "monedasNew/1.000_Pesos_Biodiversidad_—_Tortuga_Caguama_(2012–presente)_Reverso.png",
  },
  moneda_1500_oro_50_anos_banrep_1973: {
    a: "monedasNew/1.500_Pesos_de_Oro_—_50_Años_del_Banrep_y_Museo_del_Oro_(1973)_Anverso.png",
    r: "monedasNew/1.500_Pesos_de_Oro_—_50_Años_del_Banrep_y_Museo_del_Oro_(1973)_Reverso.png",
  },
  moneda_10_reales_1_peso_nueva_granada_1847: {
    a: "monedasNew/10_Reales_(1_Peso)_—_República_de_la_Nueva_Granada_(1847–1849)_Anverso.png",
    r: "monedasNew/10_Reales_(1_Peso)_—_República_de_la_Nueva_Granada_(1847–1849)_Reverso.png",
  },
  moneda_10000_conmemorativa_maracaibo_2023: {
    a: "monedasNew/10.000_Pesos_Conmemorativa_—_200_Años_Batalla_Naval_del_Lago_de_Maracaibo_(2023)_Anverso.png",
    r: "monedasNew/10.000_Pesos_Conmemorativa_—_200_Años_Batalla_Naval_del_Lago_de_Maracaibo_(2023)_Reverso.png",
  },
  moneda_100_biodiversidad_frailejon_2012: {
    a: "monedasNew/100_Pesos_Biodiversidad_—_Frailejón_de_los_Páramos_(2012–presente)_Anverso.png",
    r: "monedasNew/100_Pesos_Biodiversidad_—_Frailejón_de_los_Páramos_(2012–presente)_Reverso.png",
  },
  moneda_100_escudo_bronce_aluminio_1992: {
    a: "monedasNew/100_Pesos_—_Escudo_de_Colombia_en_Bronce-Aluminio_(1992–2012)_Anverso.png",
    r: "monedasNew/100_Pesos_—_Escudo_de_Colombia_en_Bronce-Aluminio_(1992–2012)_Reverso.png",
  },
  moneda_2_cuartos_centavos_1881: {
    a: "monedasNew/2_cuartos_Centavos_—_Estados_Unidos_de_Colombia_(1881)_Anverso.png",
    r: "monedasNew/2_cuartos_Centavos_—_Estados_Unidos_de_Colombia_(1881)_Reverso.png",
  },
  moneda_2_escudos_felipe_iv_macuquina: {
    a: "monedasNew/2_Escudos_de_Felipe_IV_—_Macuquina_de_Oro_anverso.png",
    r: "monedasNew/2_Escudos_de_Felipe_IV_—_Macuquina_de_Oro_reverso.png",
  },
  moneda_2_reales_fernando_vii_popayan_1810: {
    a: "monedasNew/2_Reales_de_Fernando_VII_—_Moneda_Realista_de_Popayán_(1810–1820)_anverso.png",
    r: "monedasNew/2_Reales_de_Fernando_VII_—_Moneda_Realista_de_Popayán_(1810–1820)_reverso.png",
  },
  moneda_20_centavos_plata_santander_1945: {
    a: "monedasNew/20_Centavos_de_Plata_—_Francisco_de_Paula_Santander_(1945–1951)_Anverso.png",
    r: "monedasNew/20_Centavos_de_Plata_—_Francisco_de_Paula_Santander_(1945–1951)_Reverso.png",
  },
  moneda_20_pesos_bolivar_1982: {
    a: "monedasNew/20_Pesos_—_Simón_Bolívar_(1982–1989)_Anverso.png",
    r: "monedasNew/20_Pesos_—_Simón_Bolívar_(1982–1989)_Reverso.png",
  },
  moneda_200_biodiversidad_guacamaya_2012: {
    a: "monedasNew/200_Pesos_Biodiversidad_—_Guacamaya_Bandera_(2012–presente)_Anverso.png",
    r: "monedasNew/200_Pesos_Biodiversidad_—_Guacamaya_Bandera_(2012–presente)_Reverso.png",
  },
  moneda_5_pesos_congreso_eucaristico_1968: {
    a: "monedasNew/5_Pesos_Conmemorativos_—_XXXIX_Congreso_Eucarístico_Internacional_(1968)_Anverso.png",
    r: "monedasNew/5_Pesos_Conmemorativos_—_XXXIX_Congreso_Eucarístico_Internacional_(1968)_Reverso.png",
  },
  moneda_50_centavos_plata_bolivar_1912: {
    a: "monedasNew/50_Centavos_de_Plata_—_Simón_Bolívar_(1912–1933)_Anverso.png",
    r: "monedasNew/50_Centavos_de_Plata_—_Simón_Bolívar_(1912–1933)_Reverso.png",
  },
  moneda_50_biodiversidad_oso_anteojos_2012: {
    a: "monedasNew/50_Pesos_Biodiversidad_—_Oso_de_Anteojos_(2012–presente)_Anverso.png",
    r: "monedasNew/50_Pesos_Biodiversidad_—_Oso_de_Anteojos_(2012–presente)_Reverso.png",
  },
  moneda_50_escudo_alpaca_1989: {
    a: "monedasNew/50_Pesos_—_Escudo_de_Colombia_en_Alpaca_(1989–2012)_Anverso.png",
    r: "monedasNew/50_Pesos_—_Escudo_de_Colombia_en_Alpaca_(1989–2012)_Reverso.png",
  },
  moneda_500_biodiversidad_rana_cristal_2012: {
    a: "monedasNew/500_Pesos_Biodiversidad_—_Rana_de_Cristal_(2012–presente)_Anverso.png",
    r: "monedasNew/500_Pesos_Biodiversidad_—_Rana_de_Cristal_(2012–presente)_Reverso.png",
  },
  moneda_8_reales_columnarios_carlos_iii_1762: {
    a: "monedasNew/8_Reales_Columnarios_de_Carlos_III_(1762–1770)_anverso.png",
    r: "monedasNew/8_Reales_Columnarios_de_Carlos_III_(1762–1770)_reverso.png",
  },
  moneda_8_reales_felipe_v_santafe: {
    a: "monedasNew/8_Reales_de_Felipe_V_—_Macuquina_de_Plata_(Santafé)_anverso.png",
    r: "monedasNew/8_Reales_de_Felipe_V_—_Macuquina_de_Plata_(Santafé)_reverso.png",
  },
  moneda_cuarto_real_cuartillo_felipe_iii: {
    a: "monedasNew/cuarto_Real_Cuartillo_-_Philip_III_anverso.png",
    r: "monedasNew/cuarto_Real_Cuartillo_-_Philip_III_reverso.png",
  },
  billete_1_peso_oro_banrep_caldas_1923: {
    a: "billetesNew/1_Peso_Oro_—_Primera_Emisión_Definitiva_del_Banrep_(1923,_Francisco_José_de_Caldas)_Anverso.jpg",
    r: "billetesNew/1_Peso_Oro_—_Primera_Emisión_Definitiva_del_Banrep_(1923,_Francisco_José_de_Caldas)_Reverso.jpg",
  },
  billete_1_peso_oro_boyaca_1953: {
    a: "billetesNew/1_Peso_Oro_—_Puente_de_Boyacá,_Bolívar_y_Santander_(1953)_Anverso.jpg",
    r: "billetesNew/1_Peso_Oro_—_Puente_de_Boyacá,_Bolívar_y_Santander_(1953)_Reverso.jpg",
  },
  billete_1_peso_certificado_plata_1932: {
    a: "billetesNew/1_Peso_Plata_—_Certificado_de_Plata_del_Banrep_(1932)_Anverso.jpg",
    r: "billetesNew/1_Peso_Plata_—_Certificado_de_Plata_del_Banrep_(1932)_Reverso.jpg",
  },
  billete_1_peso_banco_nacional_1888: {
    a: "billetesNew/1_Peso_—_Banco_Nacional_de_la_República_de_Colombia_(1888–1895)_Anverso.jpg",
    r: "billetesNew/1_Peso_—_Banco_Nacional_de_la_República_de_Colombia_(1888–1895)_Reverso.jpg",
  },
  billete_1_peso_banco_nacional_eeuu_1881: {
    a: "billetesNew/1_Peso_—_Banco_Nacional_de_los_Estados_Unidos_de_Colombia_(1881)_Anverso.jpg",
    r: "billetesNew/1_Peso_—_Banco_Nacional_de_los_Estados_Unidos_de_Colombia_(1881)_Reverso.jpg",
  },
  billete_1000_oro_galan_narino_1979: {
    a: "billetesNew/1.000_Pesos_Oro_—_José_Antonio_Galán_y_Palacio_de_Nariño_(1979)_Anverso.jpg",
    r: "billetesNew/1.000_Pesos_Oro_—_José_Antonio_Galán_y_Palacio_de_Nariño_(1979)_Reverso.jpg",
  },
  billete_10_centavos_1_real_banco_nacional_1888: {
    a: "billetesNew/10_Centavos_1_Real_—_Banco_Nacional_de_la_República_de_Colombia_(1888–1893)_Anverso.jpg",
    r: "billetesNew/10_Centavos_1_Real_—_Banco_Nacional_de_la_República_de_Colombia_(1888–1893)_Reverso.jpg",
  },
  billete_10_centavos_guerra_mil_dias_1900: {
    a: "billetesNew/10_Centavos_—_Guerra_de_los_Mil_Días_(1900)_Anverso.jpg",
    r: "billetesNew/10_Centavos_—_Guerra_de_los_Mil_Días_(1900)_Reverso.jpg",
  },
  billete_10_pesos_oro_narino_1941: {
    a: "billetesNew/10_Pesos_Oro_—_Antonio_Nariño_(1941–1963)_Anverso.jpg",
    r: "billetesNew/10_Pesos_Oro_—_Antonio_Nariño_(1941–1963)_Reverso.jpg",
  },
  billete_10_pesos_oro_narino_san_agustin_1963: {
    a: "billetesNew/10_Pesos_Oro_—_Antonio_Nariño_y_Parque_Arqueológico_de_San_Agustín_(1963–1980)_Anverso.jpg",
    r: "billetesNew/10_Pesos_Oro_—_Antonio_Nariño_y_Parque_Arqueológico_de_San_Agustín_(1963–1980)_Reverso.jpg",
  },
  billete_10_pesos_emergencia_mil_dias_1900: {
    a: "billetesNew/10_Pesos_—_Billete_de_Emergencia_Guerra_de_los_Mil_Días_(1900,_1._emisión)_Anverso.jpg",
    r: "billetesNew/10_Pesos_—_Billete_de_Emergencia_Guerra_de_los_Mil_Días_(1900,_1._emisión)_Reverso.jpg",
  },
  billete_100_oro_banrep_santander_1923: {
    a: "billetesNew/100_Pesos_Oro_—_Primera_Emisión_del_Banrep_(1923,_Santander_gran_formato)_Anverso.jpg",
    r: "billetesNew/100_Pesos_Oro_—_Primera_Emisión_del_Banrep_(1923,_Santander_gran_formato)_Reverso.jpg",
  },
  billete_100_oro_santander_uniforme_1953: {
    a: "billetesNew/100_Pesos_Oro_—_Santander_en_Uniforme_Militar_y_Libertad_(1953)_Anverso.jpg",
    r: "billetesNew/100_Pesos_Oro_—_Santander_en_Uniforme_Militar_y_Libertad_(1953)_Reverso.jpg",
  },
  billete_100_oro_santander_capitolio_1977: {
    a: "billetesNew/100_Pesos_Oro_—_Santander_y_Capitolio_Nacional_de_Bogotá_(1977–1980)_Anverso.jpg",
    r: "billetesNew/100_Pesos_Oro_—_Santander_y_Capitolio_Nacional_de_Bogotá_(1977–1980)_Reverso.jpg",
  },
  billete_100_junta_amortizacion_1904: {
    a: "billetesNew/100_Pesos_—_Junta_Nacional_de_Amortización_(1904)_Anverso.jpg",
    r: "billetesNew/100_Pesos_—_Junta_Nacional_de_Amortización_(1904)_Reverso.jpg",
  },
  billete_100000_lleras_cocora_2016: {
    a: "billetesNew/100.000_Pesos_(Familia_Biodiversidad)_—_Carlos_Lleras_Restrepo_y_Valle_de_Cocora_(2016–presente)_Anverso.jpg",
    r: "billetesNew/100.000_Pesos_(Familia_Biodiversidad)_—_Carlos_Lleras_Restrepo_y_Valle_de_Cocora_(2016–presente)_Reverso.jpg",
  },
  billete_2_oro_serie_clasica_torres_1926: {
    a: "billetesNew/2_Pesos_Oro_—_Primera_Serie_Clásica_del_Banrep_(1926,_Camilo_Torres)_Anverso.jpg",
    r: "billetesNew/2_Pesos_Oro_—_Primera_Serie_Clásica_del_Banrep_(1926,_Camilo_Torres)_Reverso.jpg",
  },
  billete_20_oro_caldas_barranquilla: {
    a: "billetesNew/20_Pesos_Oro_—_Caldas_y_Antiguo_Edificio_del_Banrep_en_Barranquilla_Anverso.jpg",
    r: "billetesNew/20_Pesos_Oro_—_Caldas_y_Antiguo_Edificio_del_Banrep_en_Barranquilla_Reverso.jpg",
  },
  billete_20_oro_caldas_museo_oro_1966: {
    a: "billetesNew/20_Pesos_Oro_—_Francisco_José_de_Caldas_y_Museo_del_Oro_(1966–1983)_Anverso.jpg",
    r: "billetesNew/20_Pesos_Oro_—_Francisco_José_de_Caldas_y_Museo_del_Oro_(1966–1983)_Reverso.jpg",
  },
  billete_200_oro_bolivar_cafe_1974: {
    a: "billetesNew/200_Pesos_Oro_—_Simón_Bolívar_y_el_Recolector_de_Café_(1974–1982)_Anverso.jpg",
    r: "billetesNew/200_Pesos_Oro_—_Simón_Bolívar_y_el_Recolector_de_Café_(1974–1982)_Reverso.jpg",
  },
  billete_5000_biodiversidad_silva_paramos_2016: {
    a: "billetesNew/5.000_Pesos_(Familia_Biodiversidad)_—_José_Asunción_Silva_y_los_Páramos_(2016–presente)_Anverso.jpg",
    r: "billetesNew/5.000_Pesos_(Familia_Biodiversidad)_—_José_Asunción_Silva_y_los_Páramos_(2016–presente)_Reverso.jpg",
  },
  billete_50_oro_banrep_sucre_1923: {
    a: "billetesNew/50_Pesos_Oro_—_Primera_Emisión_del_Banrep_(1923,_Antonio_José_de_Sucre)_Anverso.jpg",
    r: "billetesNew/50_Pesos_Oro_—_Primera_Emisión_del_Banrep_(1923,_Antonio_José_de_Sucre)_Reverso.jpg",
  },
  billete_500_oro_banrep_bolivar_1923: {
    a: "billetesNew/500_Pesos_Oro_—_Primera_Emisión_del_Banrep_(1923,_Simón_Bolívar)_Anverso.jpg",
    r: "billetesNew/500_Pesos_Oro_—_Primera_Emisión_del_Banrep_(1923,_Simón_Bolívar)_Reverso.jpg",
  },
  billete_500_oro_bolivar_zipaquira_1968: {
    a: "billetesNew/500_Pesos_Oro_—_Simón_Bolívar_y_Catedral_de_Sal_de_Zipaquirá_(1968–1971)_Anverso.jpg",
    r: "billetesNew/500_Pesos_Oro_—_Simón_Bolívar_y_Catedral_de_Sal_de_Zipaquirá_(1968–1971)_Reverso.jpg",
  },
};

const ITEMS = [
  {
    id: "moneda_colonial_1810",
    t: "coin",
    n: "Moneda colonial y antecedentes de la Independencia (2 Reales de Fernando VII)",
    c: "#d9d2c0",
    a: ["1810", "FERNANDO VII"],
    r: ["👑", "2 REALES"],
    date: "1810 (Siglos XVI-1810; periodo colonial)",
    by: "La Corona española, las autoridades coloniales y las casas de moneda de Santafé y Popayán",
    h: "La economía utilizó monedas españolas y piezas acuñadas localmente. Circularon principalmente oro y plata, con valores y pesos regulados por la monarquía, expresando la autoridad del rey y facilitando el comercio, los tributos y los pagos.",
    cu: "Era un símbolo visible del poder colonial y no se identifica censura artística general, aunque la Corona controlaba estrictamente su acuñación, circulación y falsificación.",
  },

  {
    id: "medio_peso_1868",
    t: "coin",
    n: "Restablecimiento del patrón de plata (Medio Peso de los Estados Unidos de Colombia)",
    c: "#d9d2c0",
    a: ["1/2", "PESO"],
    r: ["🥈", "1868"],
    date: "1868 (Periodo 1864-1870)",
    by: "Gobierno de los Estados Unidos de Colombia y Congreso; casas de moneda nacionales y regionales",
    h: "Tras ensayos y rectificaciones sobre la ley monetaria, la ley del 24 de octubre de 1867 restableció el patrón plata (peso de 25 gramos y ley .900), circulando también medios pesos y fracciones.",
    cu: "Surgieron incentivos para llevar a la ceca monedas de menor pureza, lo que podía debilitar la calidad del dinero en circulación.",
  },

  {
    id: "la_pelucona_carlos_iii_1789",
    t: "coin",
    n: 'Escudos "La Pelucona" de Carlos III',
    c: "#ffd166",
    a: ["1789", "PELUCONA"],
    r: ["👑", "ESCUDOS"],
    date: "1789 (Reinado de Carlos III)",
    by: "La Corona española, durante el reinado de Carlos III, y las casas de moneda autorizadas",
    h: "Pieza de oro conocida como 'La Pelucona' que muestra el retrato del monarca en una cara y el escudo de la Corona en la otra, identificando la autoridad emisora y la pertenencia al sistema español.",
    cu: "El retrato del rey convertía la moneda cotidiana en un recordatorio constante de la autoridad política colonial.",
  },
  {
    id: "dos_reales_cartagena_1812",
    t: "coin",
    n: "2 Reales del Estado de Cartagena",
    c: "#c9b37e",
    a: ["2", "REALES"],
    r: ["⚔", "1812"],
    date: "1812 (Periodo de la Independencia)",
    by: "Las autoridades patriotas del Estado de Cartagena",
    h: "Emitida por Cartagena durante la independencia para atender necesidades económicas del gobierno patriota, con símbolos y leyendas del Estado de Cartagena que buscaban afirmar una autoridad distinta a la Corona.",
    cu: "Durante la Reconquista, las autoridades realistas combatieron los signos monetarios patriotas y restringieron su circulación.",
  },
  {
    id: "real_cundinamarca_la_china_1813",
    t: "coin",
    n: '1 Real de Cundinamarca "La China"',
    c: "#d9d2c0",
    a: ["1", "REAL"],
    r: ["🌿", "LA CHINA"],
    date: "1813 (Periodo de la Independencia)",
    by: "Gobierno de Cundinamarca; el diseño de 'La China' se relaciona con Antonio Nariño",
    h: "Moneda de un real de las emisiones de Cundinamarca conocida como 'La China', con perfil femenino en una cara y motivo vegetal con denominación en la otra, apartándose del retrato del monarca español.",
    cu: "Cambiar los símbolos monetarios era una forma de expresar un nuevo lenguaje político y una autoridad diferente.",
  },
  {
    id: "ocho_reales_provincias_unidas_1819",
    t: "coin",
    n: "8 Reales de las Provincias Unidas de la Nueva Granada",
    c: "#d9d2c0",
    a: ["8", "REALES"],
    r: ["🌱", "1819"],
    date: "1819 (Periodo de la Independencia)",
    by: "Las autoridades de las Provincias Unidas de la Nueva Granada",
    h: "Emitida en el contexto de las Provincias Unidas de la Nueva Granada, con busto femenino en el anverso y símbolo vegetal con letras y marcas de valor en el reverso para identificar emisiones propias.",
    cu: "La guerra, los cambios de autoridad y la escasez de recursos dificultaban la estabilidad monetaria y la confianza en las piezas.",
  },
  {
    id: "ocho_reales_republica_1820",
    t: "coin",
    n: "8 Reales de la República de Colombia",
    c: "#d9d2c0",
    a: ["8", "REALES"],
    r: ["🇨🇴", "1820"],
    date: "1820 (Periodo republicano inicial)",
    by: "Las autoridades de la República de Colombia en el proceso de organización republicana",
    h: "Conserva el formato metálico de ocho reales e incorpora referencias a la República de Colombia, con retrato y símbolos del reverso vinculados al nuevo orden político tras las victorias independentistas.",
    cu: "La transición desde las monedas coloniales no fue inmediata: coexistían piezas de distintos periodos y características.",
  },
  {
    id: "cuarto_real_nueva_granada_1839",
    t: "coin",
    n: "1¼ de Real de la Nueva Granada",
    c: "#d9d2c0",
    a: ["1/4", "REAL"],
    r: ["🌾", "1839"],
    date: "1839 (Periodo de la Nueva Granada)",
    by: "El gobierno de la Nueva Granada y las autoridades encargadas de la acuñación",
    h: "Moneda fraccionaria de un cuarto de real emitida en la Nueva Granada, con elementos vegetales y denominación en ambas caras, pensada para pagos de menor valor y transacciones cotidianas.",
    cu: "Las piezas de baja denominación eran clave para facilitar los intercambios pequeños en la vida económica diaria.",
  },
  {
    id: "diez_pesos_oro_el_condor_1858",
    t: "coin",
    n: '10 Pesos de Oro "El Cóndor"',
    c: "#ffd166",
    a: ["10", "PESOS"],
    r: ["🦅", "CÓNDOR"],
    date: "1858 (Periodo de la Nueva Granada)",
    by: "El gobierno de la Nueva Granada y las autoridades monetarias de la época",
    h: "Moneda de diez pesos de oro llamada 'El Cóndor', perteneciente a las emisiones republicanas de la Nueva Granada, con retrato en una cara y escudo con el cóndor en la otra.",
    cu: "Su denominación y material reflejan el peso del oro y los debates sobre el patrón monetario y el modelo económico.",
  },
  {
    id: "ficha_1_tarro_la_amalia",
    t: "coin",
    n: "Ficha 1 Tarro - Hacienda La Amalia",
    c: "#c9b37e",
    a: ["1", "TARRO"],
    r: ["🏡", "LA AMALIA"],
    date: "No indicado",
    by: "La Hacienda La Amalia (autoría individual o autoridad no identificada en el banco de imágenes)",
    h: "Ficha vinculada a la Hacienda La Amalia con denominación de un tarro, mostrando en ambas caras la inscripción del lugar y el valor señalado en lugar de ser una moneda nacional.",
    cu: "No se precisa fecha, lugar exacto ni condiciones de uso en el material suministrado; evidencia intercambios ligados a espacios o actividades particulares.",
  },
  {
    id: "cincuenta_centavos_la_cocobola_1887",
    t: "coin",
    n: '50 Centavos "La Cocobola"',
    c: "#d9d2c0",
    a: ["50", "CENTAVOS"],
    r: ["🛡", "COCOBOLA"],
    date: "1887 (Periodo de la Regeneración)",
    by: "Autoridad emisora no especificada en el banco de imágenes",
    h: "Pieza de cincuenta centavos identificada como 'La Cocobola', con retrato y escudo en sus caras, denominación y referencias a Bogotá, circulando durante la Regeneración.",
    cu: "Muestra que durante la Regeneración el efectivo no se limitaba al papel moneda, pese a la centralización de la emisión de billetes.",
  },
  {
    id: "cincuenta_centavos_cristobal_colon_1892",
    t: "coin",
    n: "50 Centavos de Cristóbal Colón",
    c: "#d9d2c0",
    a: ["50", "CENTAVOS"],
    r: ["🧭", "COLÓN"],
    date: "1892 (Periodo de la República de Colombia)",
    by: "Autoridad emisora no especificada en el banco de imágenes",
    h: "Moneda de cincuenta centavos con el retrato de Cristóbal Colón en una cara y un escudo en la otra, combinando figura histórica con símbolos institucionales y denominación.",
    cu: "El banco de imágenes no explica el motivo específico de elegir a Colón ni las condiciones de emisión de la pieza.",
  },
  {
    id: "billete_1000_pesos_banco_nacional_1895",
    t: "note",
    n: "Billete de 1.000 Pesos del Banco Nacional",
    c: "#bfe3c0",
    a: ["1.000", "PESOS"],
    r: ["🏦", "1895"],
    date: "1895 (Periodo de operación y liquidación del Banco Nacional)",
    by: "Banco Nacional (emisiones oficiales de la época)",
    h: "Billete de mil pesos impreso en ambas caras con elementos ornamentales, inscripciones y denominación, ubicado en los años finales del Banco Nacional antes de su liquidación y disolución efectiva.",
    cu: "La emisión excesiva y los problemas fiscales redujeron la confianza y el poder adquisitivo al financiar al Estado sin límites creíbles.",
  },
  {
    id: "cinco_centavos_lazareto_1921",
    t: "coin",
    n: "5 Centavos de Lazareto",
    c: "#d9d2c0",
    a: ["5", "CENTAVOS"],
    r: ["🏥", "LAZARETO"],
    date: "1921 (Periodo de la República de Colombia)",
    by: "Autoridad emisora no identificada en el banco de imágenes",
    h: "Moneda de cinco centavos con la denominación 'Lazareto', mostrando en ambas caras la identificación de la pieza y su valor como una emisión particular.",
    cu: "El material no detalla quién ordenó su emisión, dónde circuló ni su alcance, aunque muestra la existencia de emisiones especiales.",
  },
  {
    id: "billete_5_pesos_oro_resellado_1923",
    t: "note",
    n: "Billete de 5 Pesos Oro Resellado",
    c: "#ffe08a",
    a: ["5", "PESOS ORO"],
    r: ["🔖", "RESELLADO"],
    date: "1923 (Periodo de la República de Colombia)",
    by: "Autoridad emisora original y entidad del resello no especificadas en el banco de imágenes",
    h: "Billete de cinco pesos oro con un resello visible sobre el diseño impreso y elementos gráficos en ambas caras, señal de una intervención posterior a su impresión.",
    cu: "Sin información adicional no se precisan el motivo exacto, la fecha de la intervención ni la entidad que realizó el resello.",
  },
  {
    id: "billete_1000_gaitan_2006",
    t: "note",
    n: "Billete de 1.000 Pesos (Jorge Eliécer Gaitán)",
    c: "#bfe3c0",
    a: ["1.000", "GAITÁN"],
    r: ["🗣", "2006"],
    date: "2006 (fecha impresa: 9 de noviembre de 2006; familia emitida desde 2001)",
    by: "Banco de la República de Colombia; diseño de José Antonio Suárez",
    h: "Rinde homenaje al líder político Jorge Eliécer Gaitán, con su retrato y escena de manifestación popular en el anverso, y Gaitán ante la multitud con su firma y frases en el reverso; reemplazó al billete de $1.000 de Simón Bolívar y luego dio paso a la moneda de $1.000.",
    cu: "Incorporó figuras políticas del siglo XX en el papel moneda y salió gradualmente por razones técnicas y económicas de durabilidad del efectivo de uso masivo.",
  },
  {
    id: "billete_1_peso_oro_1974",
    t: "note",
    n: "Billete de 1 Peso Oro (Simón Bolívar y Francisco de Paula Santander)",
    c: "#bfe3c0",
    a: ["1", "PESO ORO"],
    r: ["🦅", "1974"],
    date: "1974 (fecha impresa: 7 de agosto de 1974)",
    by: "Banco de la República de Colombia (Imprenta de Billetes)",
    h: "Combina en el anverso los retratos de Simón Bolívar y Francisco de Paula Santander rodeados de laureles, y en el reverso un cóndor de los Andes sobre el Salto del Tequendama y el nevado del Tolima, coronado por la Libertad.",
    cu: "Representa cuando el peso aún conservaba la denominación 'oro' y perdió practicidad en papel por la inflación acumulada de los años setenta y ochenta.",
  },
  {
    id: "billete_medio_peso_oro_narino",
    t: "note",
    n: "Billete de ½ Peso Oro (Antonio Nariño)",
    c: "#ffe08a",
    a: ["1/2", "NARIÑO"],
    r: ["🛡", "1948"],
    date: "1948 (ficha técnica)",
    by: "República de Colombia; impreso por la American Bank Note Company",
    h: "Emitido en medio peso oro (50 centavos) con el retrato central de Antonio Nariño y firmas oficiales en el anverso, y el Escudo Nacional flanqueado por '1/2' en el reverso, ante la escasez de moneda metálica fraccionaria tras la Segunda Guerra Mundial.",
    cu: "Fue una emisión provisional de emergencia para el comercio menudo e ilustra la dependencia de imprentas extranjeras como la American Bank Note Company.",
  },
  {
    id: "billete_20000_garavito_2009",
    t: "note",
    n: "Billete de 20.000 Pesos (Julio Garavito Armero)",
    c: "#bfe3c0",
    a: ["20.000", "GARAVITO"],
    r: ["🌍", "2009"],
    date: "2009 (fecha impresa: 24 de agosto de 2009; familia emitida desde 1996)",
    by: "Banco de la República de Colombia (Imprenta de Billetes); diseño de Juan Cárdenas",
    h: "Homenajea al astrónomo, matemático e ingeniero Julio Garavito Armero, con su retrato y la Luna en el anverso y una vista de la Tierra desde el espacio, figuras geométricas euclidianas y elementos del Observatorio Astronómico Nacional en el reverso.",
    cu: "Amplió la identidad nacional en los billetes hacia la ciencia y fue blanco frecuente de falsificaciones antes de ser reemplazado por la familia de 2016.",
  },
  {
    id: "billete_5000_silva_2013",
    t: "note",
    n: "Billete de 5.000 Pesos (José Asunción Silva)",
    c: "#ffb4a2",
    a: ["5.000", "SILVA"],
    r: ["🌙", "2013"],
    date: "2013 (fecha impresa: 1.º de septiembre de 2013; familia emitida desde 1995)",
    by: "Banco de la República de Colombia (Imprenta de Billetes); diseño de Juan Cárdenas",
    h: "Dedicado al poeta modernista José Asunción Silva, con su retrato y paisaje de alamedas en el anverso y una escena inspirada en su poema 'Nocturno' bajo luna llena y monumento funerario en el reverso.",
    cu: "El monumento funerario del reverso incluye microimpreso el texto del poema 'Nocturno' y el billete cedió paso al de $5.000 emitido desde 2016.",
  },
  {
    id: "billete_500_peso_oro_santander_1984",
    t: "note",
    n: "Billete de 500 Pesos Oro (Francisco de Paula Santander)",
    c: "#bfe3c0",
    a: ["500", "SANTANDER"],
    r: ["🏛", "1984"],
    date: "1984 (fecha impresa: 20 de julio de 1984)",
    by: "Banco de la República de Colombia (Imprenta de Billetes)",
    h: "Muestra en el anverso a Francisco de Paula Santander con pluma y documentos por su rol como 'Hombre de las Leyes', y en el reverso el patio interior de la Casa de Moneda de Bogotá y una prensa histórica de volante.",
    cu: "Perdió relevancia para pagos mayores por el alza sostenida de precios y fue sustituido por la moneda de $500 a partir de 1993.",
  },
  {
    id: "billete_10000_pola_2007",
    t: "note",
    n: "Billete de 10.000 Pesos (Policarpa Salavarrieta)",
    c: "#ffb4a2",
    a: ["10.000", "POLA"],
    r: ["🏘", "2007"],
    date: "2007 (fecha impresa: 20 de agosto de 2007; familia emitida desde 1995)",
    by: "Banco de la República de Colombia (Imprenta de Billetes); diseño basado en retrato atribuido a José María Espinosa",
    h: "Conmemora a Policarpa Salavarrieta ('La Pola') con su retrato y franjas geométricas precolombinas en el anverso, y la plaza principal de Guaduas con escenas costumbristas del siglo XIX en el reverso.",
    cu: "Tras el robo al Banco de la República en Valledupar en 1994, impulsó mayores estándares de seguridad y luego fue reemplazado desde 2016 por el billete de Virginia Gutiérrez de Pineda.",
  },
  {
    id: "billete_1000_bolivar_1995",
    t: "note",
    n: "Billete de 1.000 Pesos (Simón Bolívar)",
    c: "#bfe3c0",
    a: ["1.000", "BOLÍVAR"],
    r: ["🐎", "1995"],
    date: "1995 (fecha impresa: 21 de abril de 1995; familia emitida entre 1982 y 1995)",
    by: "Banco de la República de Colombia (Imprenta de Billetes)",
    h: "Presenta en el anverso a Simón Bolívar junto al Puente de Boyacá y su monumento, y en el reverso el Monumento a los Lanceros del Pantano de Vargas (de Rodrigo Arenas Betancourt), la Libertad y motivos precolombinos.",
    cu: "Su alta rotación aceleraba el desgaste y encarecía la reposición, por lo que fue reemplazado por la moneda bimetálica de $1.000 (1996) y luego por el billete de Gaitán (2001).",
  },
  {
    id: "billete_2_pesos_oro_pola_1976",
    t: "note",
    n: "Billete de 2 Pesos Oro (Policarpa Salavarrieta)",
    c: "#ffe08a",
    a: ["2", "PESOS ORO"],
    r: ["⚓", "1976"],
    date: "1976",
    by: "Banco de la República de Colombia; diseño e impresión institucional de la época",
    h: "Presenta a Policarpa Salavarrieta en una cara y una composición alusiva al comercio marítimo en la otra, circulando como denominación baja de uso cotidiano.",
    cu: "Facilitaba pagos pequeños, pero su uso frecuente en papel provocaba rápido deterioro y requería reposición constante.",
  },
  {
    id: "billete_5_pesos_oro_cordova_1977",
    t: "note",
    n: "Billete de 5 Pesos Oro (José María Córdova)",
    c: "#ffe08a",
    a: ["5", "CÓRDOVA"],
    r: ["🏰", "1977"],
    date: "1977",
    by: "Banco de la República de Colombia; diseño e impresión institucional de la época",
    h: "Muestra el retrato del general José María Córdova y el Castillo de San Felipe de Barajas, vinculando a un protagonista de la Independencia con un escenario histórico y militar.",
    cu: "Evidencia cómo los referentes militares predominaron durante buena parte de la historia del billete colombiano frente a otros sectores sociales.",
  },
  {
    id: "billete_10000_pesos_oro_indigena_fauna",
    t: "note",
    n: "Billete de 10.000 Pesos Oro (motivos indígenas y fauna)",
    c: "#bfe3c0",
    a: ["10.000", "PESOS ORO"],
    r: ["🦜", "FAUNA"],
    date: "Sin fecha legible en la imagen",
    by: "Banco de la República de Colombia (diseñador no identificado en la imagen)",
    h: "Exhibe una composición de fauna y elementos geográficos en una cara y el retrato de una mujer indígena en la otra, incorporando referencias a la diversidad natural y cultural.",
    cu: "El archivo no precisa el año, el nombre de la mujer retratada ni el contexto exacto de emisión, aunque amplía la memoria visual más allá de próceres militares.",
  },
  {
    id: "billete_20_pesos_oro_caldas",
    t: "note",
    n: "Billete de 20 Pesos Oro (Francisco José de Caldas)",
    c: "#ffe08a",
    a: ["20", "CALDAS"],
    r: ["📐", "PESOS ORO"],
    date: "Fecha no legible en la imagen",
    by: "Banco de la República de Colombia (diseñador no identificado en la imagen)",
    h: "Presenta un retrato masculino asociado en registros históricos con Francisco José de Caldas y un diseño ornamental con elementos propios de la impresión de billetes de su época.",
    cu: "Recuerda el aporte de la ciencia y el conocimiento en la formación de la nación, aunque el año no se alcanza a leer en la imagen del documento.",
  },
  {
    id: "billete_50_pesos_oro_camilo_torres_1973",
    t: "note",
    n: "Billete de 50 Pesos Oro (Camilo Torres Tenorio)",
    c: "#ffb4a2",
    a: ["50", "CAMILO TORRES"],
    r: ["🌸", "1973"],
    date: "1973",
    by: "Banco de la República de Colombia; diseño e impresión institucional de la época",
    h: "Asociado a Camilo Torres Tenorio, protagonista de la Independencia, combinando su retrato con motivos florales y ornamentales del papel moneda de ese periodo.",
    cu: "Vincula la memoria de la Independencia con el dinero cotidiano, aunque la memoria oficial no abarca por sí sola toda la diversidad de experiencias históricas.",
  },
  {
    id: "billete_50000_jorge_isaacs_1996",
    t: "note",
    n: "Billete de 50.000 Pesos (Jorge Isaacs)",
    c: "#bfe3c0",
    a: ["50.000", "ISAACS"],
    r: ["🏡", "1996"],
    date: "1996",
    by: "Banco de la República de Colombia; diseño de la familia de billetes de la época",
    h: "Presenta al escritor Jorge Isaacs, autor de María, y en la otra cara un paisaje vinculado con el Valle del Cauca y la Hacienda El Paraíso, en una de las denominaciones más altas de su tiempo.",
    cu: "Difundió el patrimonio literario colombiano y respondió a mayores valores nominales, siendo reemplazado después por la nueva familia de billetes.",
  },
  {
    id: "billete_100_pesos_oro_santander",
    t: "note",
    n: "Billete de 100 Pesos Oro (Francisco de Paula Santander)",
    c: "#ffe08a",
    a: ["100", "SANTANDER"],
    r: ["🏛", "PESOS ORO"],
    date: "Año no legible en la imagen",
    by: "Banco de la República de Colombia (diseñador no identificado en la imagen)",
    h: "Muestra una edificación en una cara y el retrato de Francisco de Paula Santander en la otra, combinando arquitectura y memoria republicana en un billete de uso diario.",
    cu: "El material gráfico no permite leer con claridad el año de impresión ni confirmar otros datos técnicos adicionales.",
  },
  {
    id: "billete_200_pesos_oro_mutis_1991",
    t: "note",
    n: "Billete de 200 Pesos Oro (José Celestino Mutis)",
    c: "#ffb4a2",
    a: ["200", "MUTIS"],
    r: ["🌿", "1991"],
    date: "1991",
    by: "Banco de la República de Colombia; diseño e impresión institucional",
    h: "Relacionado con José Celestino Mutis, naturalista, médico y promotor de la Expedición Botánica, con una composición arquitectónica y su retrato en sus caras.",
    cu: "Destaca el vínculo entre ciencia, naturaleza y biodiversidad, aunque los cambios económicos llevaron a sustituir progresivamente los billetes de bajo valor.",
  },
  {
    id: "billete_2000_pesos_oro_historica",
    t: "note",
    n: "Billete de 2.000 Pesos Oro (emisión histórica)",
    c: "#bfe3c0",
    a: ["2.000", "PESOS ORO"],
    r: ["📜", "HISTÓRICO"],
    date: "Fecha no legible en la imagen",
    by: "Banco de la República de Colombia (diseñador no identificado en la imagen)",
    h: "Presenta una escena histórica en una cara y el retrato de un personaje de la historia republicana en la otra dentro de las emisiones de dos mil pesos oro.",
    cu: "La falta de nitidez en la imagen impide confirmar con seguridad el año y la identidad exacta del personaje retratado.",
  },
  {
    id: "billete_5000_pesos_oro_historica",
    t: "note",
    n: "Billete de 5.000 Pesos Oro (emisión histórica)",
    c: "#ffe08a",
    a: ["5.000", "PESOS ORO"],
    r: ["🗿", "PATRIMONIO"],
    date: "Fecha no legible en la imagen",
    by: "Banco de la República de Colombia (diseñador no identificado en la imagen)",
    h: "Muestra el retrato de un personaje histórico y una composición vinculada al patrimonio cultural colombiano, con elementos ornamentales y una escena escultórica en el reverso.",
    cu: "Sin fecha visible ni identificación legible del retrato en la imagen aportada, no se precisa la emisión con total seguridad.",
  },
  {
    id: "billete_50000_gabo_2016",
    t: "note",
    n: "Billete de 50.000 Pesos (Gabriel García Márquez)",
    c: "#ffe08a",
    a: ["50.000", "GARCÍA MÁRQUEZ"],
    r: ["🦋", "2016"],
    date: "2016",
    by: "Banco de la República de Colombia; diseño de la nueva familia de billetes",
    h: "De la nueva familia de billetes, rinde homenaje a Gabriel García Márquez con el escritor, elementos asociados a su obra y paisajes del Caribe colombiano.",
    cu: "Reconoce la proyección internacional de la literatura colombiana y requiere controles de autenticidad por su alta denominación.",
  },
  {
    id: "billete_2000_debora_arango_2016",
    t: "note",
    n: "Billete de 2.000 Pesos (Débora Arango)",
    c: "#bfe3c0",
    a: ["2.000", "DÉBORA ARANGO"],
    r: ["🎨", "2016"],
    date: "2016",
    by: "Banco de la República de Colombia; diseño de la nueva familia de billetes",
    h: "De la nueva familia, está dedicado a la artista Débora Arango e incluye su retrato, elementos relacionados con su obra, paisajes y motivos naturales.",
    cu: "Amplía la presencia de mujeres creadoras en el dinero circulante, aunque una figura no abarca toda la diversidad artística del país.",
  },
  {
    id: "billete_2000_pesos_oro_anterior",
    t: "note",
    n: "Billete de 2.000 Pesos Oro (emisión anterior)",
    c: "#ffb4a2",
    a: ["2.000", "PESOS ORO"],
    r: ["🏛", "ANTERIOR"],
    date: "Fecha no legible en la imagen",
    by: "Banco de la República de Colombia (diseñador no identificado en la imagen)",
    h: "Emisión anterior de dos mil pesos oro con el retrato de un personaje masculino y una composición arquitectónica en la otra cara.",
    cu: "Permite comparar cambios gráficos y cromáticos del papel moneda, sin que la imagen permita establecer con certeza el año o el personaje.",
  },
  {
    id: "billete_10000_virginia_gutierrez_2016",
    t: "note",
    n: "Billete de 10.000 Pesos (Virginia Gutiérrez de Pineda)",
    c: "#ffb4a2",
    a: ["10.000", "VIRGINIA GUTIÉRREZ"],
    r: ["🌴", "2016"],
    date: "2016",
    by: "Banco de la República de Colombia; diseño de la nueva familia de billetes",
    h: "De la nueva familia, homenajea a la antropóloga Virginia Gutiérrez de Pineda por sus estudios sobre familia y cultura, con paisaje y biodiversidad amazónica en el reverso.",
    cu: "Visibiliza el aporte de las ciencias sociales y de una investigadora frente al predominio histórico de figuras políticas.",
  },
  {
    id: "billete_20000_lopez_michelsen_2016",
    t: "note",
    n: "Billete de 20.000 Pesos (Alfonso López Michelsen)",
    c: "#ffb4a2",
    a: ["20.000", "LÓPEZ MICHELSEN"],
    r: ["🌊", "2016"],
    date: "2016",
    by: "Banco de la República de Colombia; diseño de la nueva familia de billetes",
    h: "De la nueva familia, presenta a Alfonso López Michelsen y en la otra cara elementos del paisaje y la cultura del Caribe colombiano junto a motivos de biodiversidad y territorio.",
    cu: "Une memoria política con referencias regionales y naturales del Caribe colombiano.",
  },
  {
    id: "moneda_1000_pesos_1996",
    t: "coin",
    n: "Moneda de 1000 Pesos",
    c: "#c9b37e",
    a: ["100", "PESOS"],
    r: ["💠", "1996"],
    date: "1996 (año visible en la pieza)",
    by: "República de Colombia; acuñación oficial",
    h: "Muestra la denominación en una cara y motivos geométricos y ornamentales en la otra, con el año 1996 visible, dentro de las monedas fraccionarias de uso cotidiano.",
    cu: "Su diseño sencillo ayuda a identificar el valor rápido, aunque las monedas de uso frecuente se desgastan y pierden definición con el tiempo.",
  },
  {
    id: "moneda_5_pesos_oro_1924",
    t: "coin",
    n: "Moneda de 5 Pesos Oro",
    c: "#ffd166",
    a: ["5", "PESOS ORO"],
    r: ["🛡", "1924"],
    date: "1924 (año visible en la pieza)",
    by: "República de Colombia; autoridad de acuñación de la época",
    h: "Moneda de cinco pesos oro con el escudo nacional y un perfil masculino en sus caras, con fecha visible de 1924, propia del sistema monetario de comienzos del siglo XX.",
    cu: "El material gráfico no detalla el tiraje ni las circunstancias económicas concretas de esta emisión.",
  },
  {
    id: "moneda_50_centavos_1956",
    t: "coin",
    n: "Moneda de 50 Centavos",
    c: "#d9d2c0",
    a: ["50", "CENTAVOS"],
    r: ["🪶", "1956"],
    date: "1956 (año visible en la pieza)",
    by: "República de Colombia; acuñación oficial",
    h: "Presenta el escudo de Colombia en una cara y un perfil indígena en la otra, con el año 1956 visible, uniendo símbolo institucional y referencia a pueblos originarios.",
    cu: "La imagen no identifica a la persona retratada ni el criterio de selección, pero refleja diversidad cultural en la numismática.",
  },
  {
    id: "moneda_500_pesos_2010",
    t: "coin",
    n: "Moneda de 500 Pesos",
    c: "#c9b37e",
    a: ["500", "PESOS"],
    r: ["🌳", "2010"],
    date: "2010 (año visible en la pieza)",
    by: "Banco de la República de Colombia; acuñación en la Casa de Moneda",
    h: "Moneda bimetálica de quinientos pesos con el valor en una cara y el árbol de samán de Guacarí en la otra, reconociendo los esfuerzos de conservación ambiental.",
    cu: "Difunde un mensaje ambiental en un objeto cotidiano, aunque la protección del patrimonio natural requiere acciones más allá de su representación.",
  },
  {
    id: "moneda_5000_catedral_antioquia_2015",
    t: "coin",
    n: "Moneda conmemorativa de 5.000 Pesos (Catedral de Antioquia)",
    c: "#d9d2c0",
    a: ["5.000", "ANTIOQUIA"],
    r: ["⛪", "2015"],
    date: "2015 (año indicado en la pieza)",
    by: "Autoridad emisora y entidad acuñadora no especificadas en el archivo de imágenes",
    h: "Muestra la Catedral de Antioquia y la denominación de cinco mil pesos en una cara, y un retrato religioso en la otra, vinculando patrimonio arquitectónico y tradición religiosa.",
    cu: "El documento no aporta datos suficientes para confirmar si tuvo circulación general cotidiana o un carácter conmemorativo/numismático.",
  },
  {
    id: "moneda_10_pesos_san_andres_cordoba_1985",
    t: "coin",
    n: "Moneda de 10 Pesos (San Andrés y Córdoba)",
    c: "#c9b37e",
    a: ["10", "SAN ANDRÉS"],
    r: ["🏇", "1985"],
    date: "1985 (año visible en la pieza)",
    by: "República de Colombia; acuñación oficial",
    h: "Incluye referencias a San Andrés y Providencia en una cara y una figura ecuestre asociada con Córdoba en la otra, con el año 1985 visible.",
    cu: "Destaca regiones y referentes territoriales más allá de los próceres más conocidos, aunque el archivo no detalla toda la conmemoración.",
  },
  {
    id: "moneda_20000_carriel_antioqueno_2024",
    t: "coin",
    n: "Moneda conmemorativa de 20.000 Pesos (Guarniel-Carriel Antioqueño)",
    c: "#d9d2c0",
    a: ["20.000", "CARRIEL"],
    r: ["⛰", "2024"],
    date: "2024",
    by: "Banco de la República; diseño del Departamento de Comunicación y Educación Económica y fabricación de Royal Dutch Mint",
    h: "Pieza heptagonal conmemorativa que muestra el carriel antioqueño en una cara y un arriero mirando las montañas en la otra, evocando trabajo, viajes y cultura de Antioquia.",
    cu: "Tiene valor nominal de curso legal y celebra una tradición artesanal regional, aunque su significado histórico es más amplio que el objeto.",
  },
  {
    id: "moneda_50_pesos_1999",
    t: "coin",
    n: "Moneda de 50 Pesos",
    c: "#d9d2c0",
    a: ["50", "PESOS"],
    r: ["📜", "1999"],
    date: "1999 (año visible en la pieza)",
    by: "República de Colombia; acuñación oficial",
    h: "Muestra la denominación y el escudo nacional en una cara, y en la otra una edificación con leyenda conmemorativa vinculada a la Constitución, con el año 1999 visible.",
    cu: "Conecta la moneda cotidiana con la memoria constitucional, aunque la imagen no detalla todo el contexto de la conmemoración.",
  },
  {
    id: "moneda_10000_pola_2012",
    t: "coin",
    n: "Moneda conmemorativa de 10.000 Pesos (Policarpa Salavarrieta)",
    c: "#d9d2c0",
    a: ["10.000", "LA POLA"],
    r: ["🏛", "2012"],
    date: "2012 (año visible en la pieza)",
    by: "Banco de la República; emisión conmemorativa oficial",
    h: "Presenta el retrato de Policarpa Salavarrieta en una cara y una construcción histórica en la otra, con denominación de diez mil pesos vinculada a la memoria de la Independencia.",
    cu: "Reconoce la participación de las mujeres en la Independencia, sin reemplazar el estudio de las múltiples experiencias de ese proceso.",
  },
  {
    id: "moneda_bicentenario_independencia_2019",
    t: "coin",
    n: "Moneda conmemorativa del Bicentenario de la Independencia",
    c: "#d9d2c0",
    a: ["10.000", "INIRIDA"],
    r: ["🪶", "2019"],
    date: "2019",
    by: "Banco de la República; emisión conmemorativa oficial",
    h: "Muestra una flor de Inírida en una cara y el perfil de una mujer indígena en la otra, junto con la referencia 1819-2019, conmemorando el bicentenario de la Independencia.",
    cu: "Integra biodiversidad y comunidades originarias en la conmemoración, como una selección simbólica dentro de múltiples perspectivas históricas.",
  },
  {
    id: "moneda_20000_centenario_banco_2023",
    t: "coin",
    n: "Moneda conmemorativa de 20.000 Pesos (100 años del Banco de la República)",
    c: "#ffd166",
    a: ["20.000", "1923-2023"],
    r: ["🗽", "CENTENARIO"],
    date: "2023",
    by: "Banco de la República; emisión conmemorativa oficial",
    h: "Moneda de veinte mil pesos relacionada con el centenario del Banco de la República (1923-2023), incorporando elementos gráficos asociados a la institución y su trayectoria.",
    cu: "Convierte el centenario institucional en pieza de memoria y colección, aunque no resume por sí sola un siglo de cambios económicos y sociales.",
  },
  {
    id: "moneda_20000_500_anos_santa_marta_2025",
    t: "coin",
    n: "Moneda conmemorativa de 20.000 Pesos (500 años de Santa Marta)",
    c: "#c9b37e",
    a: ["20.000", "SANTA MARTA"],
    r: ["🏺", "2025"],
    date: "2025",
    by: "Banco de la República; diseño del Departamento de Comunicación y Educación Económica y fabricación de Royal Dutch Mint",
    h: "Presenta la Casa de la Aduana de Santa Marta y el islote El Morro en una cara, y un pectoral de la Sierra Nevada en la otra, conmemorando los 500 años de fundación (1525-2025).",
    cu: "Es una emisión conmemorativa de curso legal que une arquitectura y orfebrería regional, sin abarcar toda la diversidad de historias y comunidades.",
  },
  {
    id: "moneda_200_pesos_2005",
    t: "coin",
    n: "Moneda de 200 Pesos",
    c: "#d9d2c0",
    a: ["200", "PESOS"],
    r: ["✳", "2005"],
    date: "2005 (año visible en la pieza)",
    by: "República de Colombia; acuñación oficial",
    h: "Muestra la denominación en una cara y un diseño geométrico de líneas y formas en la otra, con el año 2005 visible, como parte de las monedas de uso cotidiano.",
    cu: "Prioriza formas abstractas y facilita distinguir la denominación, aportando menos información histórica directa que las monedas conmemorativas.",
  },
  // ===== ÍTEMS 52 A 101 =====
  {
    id: "moneda_1_centavo_cuproniquel_1918",
    t: "coin",
    n: "1 Centavo — Libertad en Cuproníquel (1918–1948)",
    c: "#d9d2c0",
    a: ["1", "CENTAVO"],
    r: ["🗽", "1918-48"],
    date: "1918–1948",
    by: "República de Colombia; emisión o acuñación oficial",
    h: "Emisión fraccionaria colombiana acuñada en cuproníquel con la alegoría de la Libertad, cuyos motivos y denominación permiten estudiar su circulación cotidiana y la evolución del diseño monetario de la primera mitad del siglo XX.",
    cu: "Funciona como documento histórico de época; en los archivos suministrados no se registra censura ni prohibición específica sobre esta pieza.",
  },
  {
    id: "moneda_1_decimo_real_nueva_granada_1847",
    t: "coin",
    n: "1 Décimo de Real — Cobre de la Nueva Granada (1847–1848)",
    c: "#c9b37e",
    a: ["1/10", "REAL"],
    r: ["🪙", "1847-48"],
    date: "1847–1848",
    by: "República de la Nueva Granada; emisión monetaria oficial del periodo",
    h: "Moneda de cobre situada en una etapa de transformación política e institucional posterior a la Independencia, vinculada a los cambios en la organización del Estado neogranadino y sus sistemas monetarios.",
    cu: "Conserva denominaciones y símbolos propios de la transición monetaria de mediados del siglo XIX, sin registros de censura.",
  },
  {
    id: "moneda_1_escudo_oro_gran_colombia_1823",
    t: "coin",
    n: "1 Escudo de Oro — Gran Colombia (1823–1836)",
    c: "#ffd166",
    a: ["1", "ESCUDO"],
    r: ["🇨🇴", "1823-36"],
    date: "1823–1836",
    by: "República de Colombia (Gran Colombia); acuñación oficial del periodo",
    h: "Pieza de oro acuñada durante la Gran Colombia en una etapa de consolidación institucional posterior a la Independencia, reflejando la reorganización del Estado y su sistema de acuñación.",
    cu: "Documenta la transición monetaria tras la Independencia; no se registran censuras o prohibiciones sobre su diseño.",
  },
  {
    id: "moneda_1_peso_plata_pinilla_1956",
    t: "coin",
    n: "1 Peso de Plata «El Peso de Pinilla» — Bicentenario Casa de Moneda (1956)",
    c: "#d9d2c0",
    a: ["1", "PESO PLATA"],
    r: ["🏛", "1956"],
    date: "1956",
    by: "República de Colombia; emisión conmemorativa oficial",
    h: "Emisión conmemorativa en plata de 1956 por el Bicentenario de la Casa de Moneda, conocida popularmente como 'El Peso de Pinilla', que refleja los símbolos institucionales de mediados del siglo XX.",
    cu: "Conserva el testimonio material de la conmemoración bicentenaria de la ceca nacional, sin censuras documentadas en el archivo.",
  },
  {
    id: "moneda_1_peso_plata_eeuu_colombia_1862",
    t: "coin",
    n: "1 Peso de Plata — Estados Unidos de Colombia (1862–1868)",
    c: "#d9d2c0",
    a: ["1", "PESO"],
    r: ["🥈", "1862-68"],
    date: "1862–1868",
    by: "Estados Unidos de Colombia; emisión oficial del periodo",
    h: "Moneda de plata emitida bajo el régimen federal de los Estados Unidos de Colombia, testimonio de las reformas políticas y monetarias de la década de 1860.",
    cu: "Refleja la identidad simbólica del periodo federal colombiano; no se documenta censura ni restricción sobre esta emisión.",
  },
  {
    id: "moneda_1_peso_decagonal_bolivar_1967",
    t: "coin",
    n: "1 Peso Decagonal — Simón Bolívar (1967)",
    c: "#d9d2c0",
    a: ["1", "PESO"],
    r: ["⭐", "1967"],
    date: "1967",
    by: "República de Colombia; emisión o acuñación oficial",
    h: "Moneda de un peso de formato decagonal (diez lados) con la efigie de Simón Bolívar, integrando la figura del Libertador en la identidad visual del circulante cotidiano de finales de los años sesenta.",
    cu: "Destaca por su geometría decagonal distintiva y su función como soporte de memoria pública, sin censura registrada.",
  },
  {
    id: "moneda_1000_biodiversidad_tortuga_2012",
    t: "coin",
    n: "1.000 Pesos Biodiversidad — Tortuga Caguama (2012–presente)",
    c: "#ffd166",
    a: ["1.000", "PESOS"],
    r: ["🐢", "CAGUAMA"],
    date: "2012–presente",
    by: "Banco de la República; emisión oficial de la familia de biodiversidad",
    h: "Pertenece a la familia de monedas de biodiversidad puesta en circulación desde 2012, dedicada a la tortuga caguama para difundir el reconocimiento de especies y ecosistemas colombianos.",
    cu: "Utiliza el soporte monetario cotidiano para promover el patrimonio natural del país, sin restricciones ni censura.",
  },
  {
    id: "moneda_1500_oro_50_anos_banrep_1973",
    t: "coin",
    n: "1.500 Pesos de Oro — 50 Años del Banrep y Museo del Oro (1973)",
    c: "#ffd166",
    a: ["1.500", "PESOS ORO"],
    r: ["🏺", "1973"],
    date: "1973",
    by: "Banco de la República; emisión oficial conmemorativa",
    h: "Emisión conmemorativa de oro acuñada en 1973 para celebrar los 50 años de fundación del Banco de la República y el patrimonio del Museo del Oro.",
    cu: "Combina el valor numismático del oro con la celebración institucional del banco emisor y la orfebrería prehispánica.",
  },
  {
    id: "moneda_10_reales_1_peso_nueva_granada_1847",
    t: "coin",
    n: "10 Reales (1 Peso) — República de la Nueva Granada (1847–1849)",
    c: "#d9d2c0",
    a: ["10", "REALES"],
    r: ["⚖", "1847-49"],
    date: "1847–1849",
    by: "República de la Nueva Granada; emisión monetaria oficial del periodo",
    h: "Pieza equivalente a un peso emitida durante la transición al sistema decimal en la República de la Nueva Granada, reflejando la reorganización del Estado y su estructura monetaria.",
    cu: "Evidencia el paso histórico entre el sistema colonial de reales y la consolidación del peso como unidad monetaria.",
  },
  {
    id: "moneda_10000_conmemorativa_maracaibo_2023",
    t: "coin",
    n: "10.000 Pesos Conmemorativa — 200 Años Batalla Naval del Lago de Maracaibo (2023)",
    c: "#d9d2c0",
    a: ["10.000", "PESOS"],
    r: ["⛵", "2023"],
    date: "2023",
    by: "Banco de la República / República de Colombia; emisión conmemorativa oficial",
    h: "Moneda conmemorativa emitida en 2023 al cumplirse el bicentenario de la Batalla Naval del Lago de Maracaibo (1823), episodio decisivo en la consolidación de la Independencia.",
    cu: "Convierte una efeméride naval e histórica en pieza de memoria pública y colección numismática.",
  },
  {
    id: "moneda_100_biodiversidad_frailejon_2012",
    t: "coin",
    n: "100 Pesos Biodiversidad — Frailejón de los Páramos (2012–presente)",
    c: "#c9b37e",
    a: ["100", "PESOS"],
    r: ["🌱", "FRAILEJÓN"],
    date: "2012–presente",
    by: "Banco de la República; emisión oficial de la familia de biodiversidad",
    h: "Moneda de cien pesos de la serie de biodiversidad dedicada al frailejón, especie emblemática de los páramos colombianos y fundamental para la regulación hídrica.",
    cu: "Integra la educación ambiental y la conservación de ecosistemas de alta montaña en el efectivo de uso diario.",
  },
  {
    id: "moneda_100_escudo_bronce_aluminio_1992",
    t: "coin",
    n: "100 Pesos — Escudo de Colombia en Bronce-Aluminio (1992–2012)",
    c: "#c9b37e",
    a: ["100", "PESOS"],
    r: ["🛡", "1992-2012"],
    date: "1992–2012",
    by: "República de Colombia; acuñación oficial",
    h: "Moneda de cien pesos acuñada en aleación de bronce-aluminio entre 1992 y 2012 con el Escudo Nacional, pieza habitual de las transacciones cotidianas durante dos décadas.",
    cu: "Representa el diseño institucional previo a la introducción de la familia de biodiversidad en 2012.",
  },
  {
    id: "moneda_2_cuartos_centavos_1881",
    t: "coin",
    n: "2 cuartos Centavos — Estados Unidos de Colombia (1881)",
    c: "#c9b37e",
    a: ["2/4", "CENTAVOS"],
    r: ["🪙", "1881"],
    date: "1881",
    by: "Estados Unidos de Colombia; emisión oficial del periodo",
    h: "Pieza fraccionaria de baja denominación emitida en 1881 bajo los Estados Unidos de Colombia, destinada a facilitar intercambios menudos en el comercio local.",
    cu: "Documenta las subdivisiones fraccionarias del sistema decimal durante el periodo federal.",
  },
  {
    id: "moneda_2_escudos_felipe_iv_macuquina",
    t: "coin",
    n: "2 Escudos de Felipe IV — Macuquina de Oro",
    c: "#ffd166",
    a: ["2", "ESCUDOS"],
    r: ["👑", "MACUQUINA"],
    date: "Siglo XVII (reinado de Felipe IV)",
    by: "Autoridad emisora monárquica española; acuñación colonial",
    h: "Moneda macuquina de oro acuñada de forma artesanal a golpe de martillo durante el periodo colonial bajo el reinado de Felipe IV, testimonio de las formas de intercambio hispánicas.",
    cu: "Su forma irregular es característica de las acuñaciones macuquinas coloniales antes de la mecanización con prensa de volante.",
  },
  {
    id: "moneda_2_reales_fernando_vii_popayan_1810",
    t: "coin",
    n: "2 Reales de Fernando VII — Moneda Realista de Popayán (1810–1820)",
    c: "#d9d2c0",
    a: ["2", "REALES"],
    r: ["👑", "POPAYÁN"],
    date: "1810–1820",
    by: "Autoridad emisora monárquica española; ceca realista de Popayán",
    h: "Acuñada en la Casa de Moneda de Popayán durante los años de transición y conflicto independentista (1810–1820), reafirmando la continuidad del sistema monetario realista en esa plaza.",
    cu: "Evidencia la coexistencia y disputa monetaria entre cecas realistas y emisiones patriotas durante las guerras de Independencia.",
  },
  {
    id: "moneda_20_centavos_plata_santander_1945",
    t: "coin",
    n: "20 Centavos de Plata — Francisco de Paula Santander (1945–1951)",
    c: "#d9d2c0",
    a: ["20", "CENTAVOS"],
    r: ["🎖", "1945-51"],
    date: "1945–1951",
    by: "República de Colombia; acuñación oficial",
    h: "Moneda de plata de veinte centavos con el perfil de Francisco de Paula Santander, consolidando la presencia de los próceres de la Independencia en la moneda fraccionaria de mediados del siglo XX.",
    cu: "Muestra el uso de plata en denominaciones fraccionarias antes de su sustitución por aleaciones industriales.",
  },
  {
    id: "moneda_20_pesos_bolivar_1982",
    t: "coin",
    n: "20 Pesos — Simón Bolívar (1982–1989)",
    c: "#ffd166",
    a: ["20", "PESOS"],
    r: ["⭐", "1982-89"],
    date: "1982–1989",
    by: "República de Colombia; acuñación oficial",
    h: "Moneda de veinte pesos con la efigie de Simón Bolívar emitida en la década de 1980, parte de la familia metálica que acompañó el crecimiento nominal de la economía.",
    cu: "Conserva la representación clásica del Libertador en piezas de circulación masiva de los años ochenta.",
  },
  {
    id: "moneda_200_biodiversidad_guacamaya_2012",
    t: "coin",
    n: "200 Pesos Biodiversidad — Guacamaya Bandera (2012–presente)",
    c: "#d9d2c0",
    a: ["200", "PESOS"],
    r: ["🦜", "GUACAMAYA"],
    date: "2012–presente",
    by: "Banco de la República; emisión oficial de la familia de biodiversidad",
    h: "Moneda de doscientos pesos de la familia de biodiversidad dedicada a la guacamaya bandera (Ara macao), destacando la avifauna y riqueza ecológica del país.",
    cu: "Difunde símbolos del patrimonio natural colombiano en las transacciones cotidianas desde 2012.",
  },
  {
    id: "moneda_5_pesos_congreso_eucaristico_1968",
    t: "coin",
    n: "5 Pesos Conmemorativos — XXXIX Congreso Eucarístico Internacional (1968)",
    c: "#d9d2c0",
    a: ["5", "PESOS"],
    r: ["✝", "1968"],
    date: "1968",
    by: "República de Colombia; emisión conmemorativa oficial",
    h: "Moneda conmemorativa de cinco pesos acuñada en 1968 con motivo del XXXIX Congreso Eucarístico Internacional celebrado en Bogotá, evento de gran relevancia histórica y social.",
    cu: "Refleja la vinculación entre acontecimientos religiosos e institucionales de proyección internacional y la acuñación oficial.",
  },
  {
    id: "moneda_50_centavos_plata_bolivar_1912",
    t: "coin",
    n: "50 Centavos de Plata — Simón Bolívar (1912–1933)",
    c: "#d9d2c0",
    a: ["50", "CENTAVOS"],
    r: ["🥈", "1912-33"],
    date: "1912–1933",
    by: "República de Colombia; acuñación oficial",
    h: "Moneda de plata de cincuenta centavos con el perfil de Simón Bolívar emitida entre 1912 y 1933, pieza clave de la estabilización monetaria tras la Guerra de los Mil Días.",
    cu: "Representa el retorno a la acuñación metálica respaldada en plata a comienzos del siglo XX.",
  },
  {
    id: "moneda_50_biodiversidad_oso_anteojos_2012",
    t: "coin",
    n: "50 Pesos Biodiversidad — Oso de Anteojos (2012–presente)",
    c: "#d9d2c0",
    a: ["50", "PESOS"],
    r: ["🐻", "OSO ANDINO"],
    date: "2012–presente",
    by: "Banco de la República; emisión oficial de la familia de biodiversidad",
    h: "Moneda de cincuenta pesos de la familia de biodiversidad dedicada al oso de anteojos (Tremarctos ornatus), especie emblemática de los bosques andinos y páramos.",
    cu: "Promueve el reconocimiento de la fauna silvestre nativa en la denominación metálica más baja de la serie actual.",
  },
  {
    id: "moneda_50_escudo_alpaca_1989",
    t: "coin",
    n: "50 Pesos — Escudo de Colombia en Alpaca (1989–2012)",
    c: "#d9d2c0",
    a: ["50", "PESOS"],
    r: ["🛡", "1989-2012"],
    date: "1989–2012",
    by: "República de Colombia; acuñación oficial",
    h: "Moneda de cincuenta pesos acuñada en alpaca entre 1989 y 2012 con el Escudo Nacional, pieza de uso masivo durante más de veinte años.",
    cu: "Antecede a la moneda de cincuenta pesos del oso de anteojos introducida con la serie de biodiversidad.",
  },
  {
    id: "moneda_500_biodiversidad_rana_cristal_2012",
    t: "coin",
    n: "500 Pesos Biodiversidad — Rana de Cristal (2012–presente)",
    c: "#c9b37e",
    a: ["500", "PESOS"],
    r: ["🐸", "RANA CRISTAL"],
    date: "2012–presente",
    by: "Banco de la República; emisión oficial de la familia de biodiversidad",
    h: "Moneda bimetálica de quinientos pesos de la familia de biodiversidad dedicada a la rana de cristal, símbolo de la megadiversidad de anfibios en Colombia.",
    cu: "Combina características bimetálicas de seguridad con la divulgación del patrimonio natural.",
  },
  {
    id: "moneda_8_reales_columnarios_carlos_iii_1762",
    t: "coin",
    n: "8 Reales Columnarios de Carlos III (1762–1770)",
    c: "#d9d2c0",
    a: ["8", "REALES"],
    r: ["🏛", "1762-70"],
    date: "1762–1770",
    by: "Autoridad emisora monárquica española; acuñación colonial",
    h: "Moneda de plata de ocho reales tipo columnario acuñada durante el reinado de Carlos III, con las Columnas de Hércules y los dos hemisferios, divisa de referencia en el comercio imperial.",
    cu: "Ejemplifica la estandarización técnica de las cecas coloniales hispanoamericanas en el siglo XVIII.",
  },
  {
    id: "moneda_8_reales_felipe_v_santafe",
    t: "coin",
    n: "8 Reales de Felipe V — Macuquina de Plata (Santafé)",
    c: "#d9d2c0",
    a: ["8", "REALES"],
    r: ["⚔", "SANTAFÉ"],
    date: "Siglo XVIII (reinado de Felipe V)",
    by: "Autoridad emisora monárquica española; ceca de Santafé",
    h: "Macuquina de plata de ocho reales acuñada en la ceca de Santafé durante el reinado de Felipe V, testimonio de la producción monetaria local en el Nuevo Reino de Granada.",
    cu: "Refleja las técnicas artesanales de acuñación colonial antes de la reforma monetaria borbónica.",
  },
  {
    id: "moneda_cuarto_real_cuartillo_felipe_iii",
    t: "coin",
    n: "Cuarto Real Cuartillo — Felipe III",
    c: "#c9b37e",
    a: ["1/4", "REAL"],
    r: ["👑", "FELIPE III"],
    date: "Comienzos del siglo XVII (reinado de Felipe III)",
    by: "Autoridad emisora monárquica española; acuñación colonial",
    h: "Pieza fraccionaria de un cuarto de real (cuartillo) correspondiente al reinado de Felipe III, utilizada para transacciones cotidianas de menor cuantía en el periodo colonial temprano.",
    cu: "Documenta la existencia de moneda menuda para el comercio diario desde los inicios de la acuñación hispánica.",
  },
  {
    id: "billete_1_peso_oro_banrep_caldas_1923",
    t: "note",
    n: "1 Peso Oro — Primera Emisión Definitiva del Banrep (1923, Francisco José de Caldas)",
    c: "#bfe3c0",
    a: ["1", "PESO ORO"],
    r: ["🔭", "1923"],
    date: "1923",
    by: "Banco de la República; primera emisión definitiva oficial",
    h: "Billete de un peso oro perteneciente a la primera emisión definitiva del recién creado Banco de la República en 1923, con la efigie del sabio Francisco José de Caldas.",
    cu: "Marca el inicio institucional del Banco de la República como emisor único y la consolidación del peso oro respaldado.",
  },
  {
    id: "billete_1_peso_oro_boyaca_1953",
    t: "note",
    n: "1 Peso Oro — Puente de Boyacá, Bolívar y Santander (1953)",
    c: "#bfe3c0",
    a: ["1", "PESO ORO"],
    r: ["🌉", "1953"],
    date: "1953",
    by: "Banco de la República / República de Colombia; emisión oficial",
    h: "Billete de un peso oro emitido en 1953 que reúne las figuras de Simón Bolívar y Francisco de Paula Santander junto con el Puente de Boyacá, escenario decisivo de la Independencia.",
    cu: "Articula los símbolos fundacionales de la República en una denominación de circulación masiva de mediados del siglo XX.",
  },
  {
    id: "billete_1_peso_certificado_plata_1932",
    t: "note",
    n: "1 Peso Plata — Certificado de Plata del Banrep (1932)",
    c: "#d9d2c0",
    a: ["1", "PESO PLATA"],
    r: ["📜", "1932"],
    date: "1932",
    by: "Banco de la República; emisión oficial",
    h: "Certificado de plata por valor de un peso emitido por el Banco de la República en 1932, respaldado en metal plata en el contexto de los ajustes monetarios de la década de 1930.",
    cu: "Muestra los instrumentos de respaldo metálico empleados por el banco emisor tras la crisis económica mundial de 1929.",
  },
  {
    id: "billete_1_peso_banco_nacional_1888",
    t: "note",
    n: "1 Peso — Banco Nacional de la República de Colombia (1888–1895)",
    c: "#ffe08a",
    a: ["1", "PESO"],
    r: ["🏦", "1888-95"],
    date: "1888–1895",
    by: "Banco Nacional de la República de Colombia",
    h: "Billete de un peso emitido por el Banco Nacional durante la Regeneración (1888–1895), periodo de centralización de la emisión de papel moneda en Colombia.",
    cu: "Documenta la circulación de billetes del Banco Nacional antes de su liquidación y del estallido de la Guerra de los Mil Días.",
  },
  {
    id: "billete_1_peso_banco_nacional_eeuu_1881",
    t: "note",
    n: "1 Peso — Banco Nacional de los Estados Unidos de Colombia (1881)",
    c: "#ffe08a",
    a: ["1", "PESO"],
    r: ["🏛", "1881"],
    date: "1881",
    by: "Banco Nacional de los Estados Unidos de Colombia",
    h: "Emisión temprana de un peso del Banco Nacional en 1881, en los inicios de la banca estatal promovida durante los gobiernos de Rafael Núñez.",
    cu: "Permite rastrear el origen institucional del papel moneda estatal colombiano en las postrimerías del periodo federal.",
  },
  {
    id: "billete_1000_oro_galan_narino_1979",
    t: "note",
    n: "1.000 Pesos Oro — José Antonio Galán y Palacio de Nariño (1979)",
    c: "#bfe3c0",
    a: ["1.000", "GALÁN"],
    r: ["🏛", "1979"],
    date: "1979",
    by: "Banco de la República; emisión oficial",
    h: "Billete de mil pesos oro de 1979 dedicado al líder comunero José Antonio Galán, acompañado del Palacio de Nariño, incorporando la memoria de la insurrección comunera de 1781.",
    cu: "Destaca por incluir al líder popular de los Comuneros en la denominación más alta de finales de los años setenta.",
  },
  {
    id: "billete_10_centavos_1_real_banco_nacional_1888",
    t: "note",
    n: "10 Centavos 1 Real — Banco Nacional de la República de Colombia (1888–1893)",
    c: "#ffb4a2",
    a: ["10", "CENTAVOS"],
    r: ["💵", "1888-93"],
    date: "1888–1893",
    by: "Banco Nacional de la República de Colombia",
    h: "Billete fraccionario de diez centavos (equivalente a un real) emitido por el Banco Nacional entre 1888 y 1893 para suplir la escasez de moneda metálica menuda.",
    cu: "Muestra la doble equivalencia nominal (centavos y reales) que persistía en la práctica cotidiana a finales del siglo XIX.",
  },
  {
    id: "billete_10_centavos_guerra_mil_dias_1900",
    t: "note",
    n: "10 Centavos — Guerra de los Mil Días (1900)",
    c: "#ffb4a2",
    a: ["10", "CENTAVOS"],
    r: ["⚔", "1900"],
    date: "1900",
    by: "Autoridad emisora de emergencia; Guerra de los Mil Días",
    h: "Billete fraccionario de diez centavos emitido en 1900 en medio de la Guerra de los Mil Días (1899–1902), conflicto civil que desestabilizó la economía y multiplicó las emisiones de emergencia.",
    cu: "Testimonio material de la crisis monetaria e inflacionaria provocada por la guerra civil de cambio de siglo.",
  },
  {
    id: "billete_10_pesos_oro_narino_1941",
    t: "note",
    n: "10 Pesos Oro — Antonio Nariño (1941–1963)",
    c: "#bfe3c0",
    a: ["10", "NARIÑO"],
    r: ["📜", "1941-63"],
    date: "1941–1963",
    by: "Banco de la República; emisión oficial",
    h: "Billete clásico de diez pesos oro con el retrato de Antonio Nariño que circuló durante más de dos décadas entre 1941 y 1963.",
    cu: "Consolida la figura del precursor de la Independencia en una denominación intermedia clave de mediados del siglo XX.",
  },
  {
    id: "billete_10_pesos_oro_narino_san_agustin_1963",
    t: "note",
    n: "10 Pesos Oro — Antonio Nariño y Parque Arqueológico de San Agustín (1963–1980)",
    c: "#bfe3c0",
    a: ["10", "NARIÑO"],
    r: ["🗿", "1963-80"],
    date: "1963–1980",
    by: "Banco de la República; emisión oficial",
    h: "Billete de diez pesos oro emitido entre 1963 y 1980 que combina el retrato de Antonio Nariño con esculturas megalíticas del Parque Arqueológico de San Agustín.",
    cu: "Integra el patrimonio arqueológico prehispánico junto a los próceres de la Independencia en el papel moneda.",
  },
  {
    id: "billete_10_pesos_emergencia_mil_dias_1900",
    t: "note",
    n: "10 Pesos — Billete de Emergencia Guerra de los Mil Días (1900, 1.ª emisión)",
    c: "#ffb4a2",
    a: ["10", "PESOS"],
    r: ["🔥", "1900"],
    date: "1900 (1.ª emisión)",
    by: "Autoridad emisora de emergencia; Guerra de los Mil Días",
    h: "Primera emisión de emergencia de diez pesos producida en 1900 durante la Guerra de los Mil Días para financiar gastos del conflicto y sostener la circulación en tiempos de escasez.",
    cu: "Ilustra las emisiones extraordinarias y de urgencia propias de los periodos de guerra civil en Colombia.",
  },
  {
    id: "billete_100_oro_banrep_santander_1923",
    t: "note",
    n: "100 Pesos Oro — Primera Emisión del Banrep (1923, Santander gran formato)",
    c: "#ffe08a",
    a: ["100", "PESOS ORO"],
    r: ["🏛", "1923"],
    date: "1923",
    by: "Banco de la República; primera emisión oficial",
    h: "Billete de gran formato de cien pesos oro de la primera emisión del Banco de la República en 1923 con la efigie de Francisco de Paula Santander.",
    cu: "Representa las denominaciones altas de la fundación del Banco de la República, con grabados clásicos de gran tamaño.",
  },
  {
    id: "billete_100_oro_santander_uniforme_1953",
    t: "note",
    n: "100 Pesos Oro — Santander en Uniforme Militar y Libertad (1953)",
    c: "#ffe08a",
    a: ["100", "SANTANDER"],
    r: ["🎖", "1953"],
    date: "1953",
    by: "Banco de la República / República de Colombia; emisión oficial",
    h: "Billete de cien pesos oro emitido en 1953 con el retrato de Francisco de Paula Santander en uniforme militar y la alegoría de la Libertad.",
    cu: "Mantiene la tradición iconográfica de Santander como símbolo institucional en las emisiones de mediados del siglo XX.",
  },
  {
    id: "billete_100_oro_santander_capitolio_1977",
    t: "note",
    n: "100 Pesos Oro — Santander y Capitolio Nacional de Bogotá (1977–1980)",
    c: "#ffb4a2",
    a: ["100", "SANTANDER"],
    r: ["🏛", "1977-80"],
    date: "1977–1980",
    by: "Banco de la República; emisión oficial",
    h: "Billete de cien pesos oro emitido entre 1977 y 1980 con la efigie de Francisco de Paula Santander y una vista del Capitolio Nacional en Bogotá.",
    cu: "Asocia al 'Hombre de las Leyes' con la sede del Congreso de la República antes de la serie de cien pesos de 1983.",
  },
  {
    id: "billete_100_junta_amortizacion_1904",
    t: "note",
    n: "100 Pesos — Junta Nacional de Amortización (1904)",
    c: "#ffe08a",
    a: ["100", "PESOS"],
    r: ["📑", "1904"],
    date: "1904",
    by: "Junta Nacional de Amortización; República de Colombia",
    h: "Billete de cien pesos emitido en 1904 por la Junta Nacional de Amortización, organismo creado tras la Guerra de los Mil Días para recoger el papel moneda depreciado y sanear las finanzas.",
    cu: "Testimonio del proceso de reconstrucción monetaria y estabilización fiscal posterior a 1902.",
  },
  {
    id: "billete_100000_lleras_cocora_2016",
    t: "note",
    n: "100.000 Pesos (Familia Biodiversidad) — Carlos Lleras Restrepo y Valle de Cocora (2016–presente)",
    c: "#bfe3c0",
    a: ["100.000", "LLERAS"],
    r: ["🌴", "2016"],
    date: "2016–presente",
    by: "Banco de la República; nueva familia de billetes",
    h: "Billete de mayor denominación en Colombia, emitido desde 2016 dentro de la familia de biodiversidad, con el expresidente Carlos Lleras Restrepo y el Valle de Cocora con la palma de cera.",
    cu: "Combina memoria política con el árbol nacional de Colombia y avanzados dispositivos de seguridad.",
  },
  {
    id: "billete_2_oro_serie_clasica_torres_1926",
    t: "note",
    n: "2 Pesos Oro — Primera Serie Clásica del Banrep (1926, Camilo Torres)",
    c: "#ffe08a",
    a: ["2", "PESOS ORO"],
    r: ["📜", "1926"],
    date: "1926",
    by: "Banco de la República; primera serie clásica oficial",
    h: "Billete de dos pesos oro de 1926 perteneciente a la primera serie clásica del Banco de la República, con el retrato del prócer Camilo Torres Tenorio.",
    cu: "Documenta la consolidación temprana del catálogo iconográfico de próceres en los billetes del Banco de la República.",
  },
  {
    id: "billete_20_oro_caldas_barranquilla",
    t: "note",
    n: "20 Pesos Oro — Caldas y Antiguo Edificio del Banrep en Barranquilla",
    c: "#ffe08a",
    a: ["20", "CALDAS"],
    r: ["🏢", "BARRANQUILLA"],
    date: "No identificada en el material suministrado",
    by: "Banco de la República; emisión oficial",
    h: "Billete de veinte pesos oro que reúne el retrato de Francisco José de Caldas con la fachada del antiguo edificio del Banco de la República en Barranquilla.",
    cu: "Destaca la presencia regional de las sucursales del banco emisor en el Caribe colombiano.",
  },
  {
    id: "billete_20_oro_caldas_museo_oro_1966",
    t: "note",
    n: "20 Pesos Oro — Francisco José de Caldas y Museo del Oro (1966–1983)",
    c: "#ffe08a",
    a: ["20", "CALDAS"],
    r: ["🏺", "1966-83"],
    date: "1966–1983",
    by: "Banco de la República; emisión oficial",
    h: "Billete de veinte pesos oro emitido entre 1966 y 1983 con Francisco José de Caldas y piezas emblemáticas del Museo del Oro.",
    cu: "Divulgó el patrimonio orfebre prehispánico colombiano en una denominación de amplio uso cotidiano.",
  },
  {
    id: "billete_200_oro_bolivar_cafe_1974",
    t: "note",
    n: "200 Pesos Oro — Simón Bolívar y el Recolector de Café (1974–1982)",
    c: "#bfe3c0",
    a: ["200", "BOLÍVAR"],
    r: ["☕", "1974-82"],
    date: "1974–1982",
    by: "Banco de la República; emisión oficial",
    h: "Billete de doscientos pesos oro emitido entre 1974 y 1982 con el retrato de Simón Bolívar y la escena de un recolector de café, símbolo de la economía agrícola nacional.",
    cu: "Une la memoria independentista con la representación del trabajo cafetero, motor económico de Colombia en el siglo XX.",
  },
  {
    id: "billete_5000_biodiversidad_silva_paramos_2016",
    t: "note",
    n: "5.000 Pesos (Familia Biodiversidad) — José Asunción Silva y los Páramos (2016–presente)",
    c: "#ffe08a",
    a: ["5.000", "SILVA"],
    r: ["🏔", "2016"],
    date: "2016–presente",
    by: "Banco de la República; nueva familia de billetes",
    h: "Billete de cinco mil pesos de la nueva familia emitida desde 2016, que mantiene el homenaje al poeta José Asunción Silva junto con los ecosistemas de páramo, frailejones y el cóndor.",
    cu: "Renueva el homenaje literario a Silva integrándolo con la temática ambiental de los páramos colombianos.",
  },
  {
    id: "billete_50_oro_banrep_sucre_1923",
    t: "note",
    n: "50 Pesos Oro — Primera Emisión del Banrep (1923, Antonio José de Sucre)",
    c: "#ffe08a",
    a: ["50", "SUCRE"],
    r: ["🎖", "1923"],
    date: "1923",
    by: "Banco de la República; primera emisión oficial",
    h: "Billete de cincuenta pesos oro de la primera emisión del Banco de la República en 1923, dedicado al Gran Mariscal de Ayacucho Antonio José de Sucre.",
    cu: "Forma parte de la serie fundacional de 1923 que rindió tributo a los principales líderes militares de la Independencia.",
  },
  {
    id: "billete_500_oro_banrep_bolivar_1923",
    t: "note",
    n: "500 Pesos Oro — Primera Emisión del Banrep (1923, Simón Bolívar)",
    c: "#ffe08a",
    a: ["500", "BOLÍVAR"],
    r: ["👑", "1923"],
    date: "1923",
    by: "Banco de la República; primera emisión oficial",
    h: "Billete de quinientos pesos oro de la primera emisión del Banco de la República en 1923 con la efigie del Libertador Simón Bolívar, la denominación más alta de aquella serie inaugural.",
    cu: "Representa el máximo valor nominal emitido en la apertura del Banco de la República en 1923.",
  },
  {
    id: "billete_500_oro_bolivar_zipaquira_1968",
    t: "note",
    n: "500 Pesos Oro — Simón Bolívar y Catedral de Sal de Zipaquirá (1968–1971)",
    c: "#bfe3c0",
    a: ["500", "BOLÍVAR"],
    r: ["⛪", "1968-71"],
    date: "1968–1971",
    by: "Banco de la República; emisión oficial",
    h: "Billete de quinientos pesos oro emitido entre 1968 y 1971 con el retrato de Simón Bolívar y una vista subterránea de la Catedral de Sal de Zipaquirá.",
    cu: "Destaca una obra arquitectónica y minera emblemática de Colombia junto a la figura del Libertador.",
  },
];

const totEl = document.getElementById("tot");
if (totEl) totEl.textContent = ITEMS.length;

/* ===== MÁQUINA DE JUEGOS ===== */
// Para agregar un juego nuevo: crea la función y añádela aquí
const GAMES = [
  { n: "Cazamonedas", d: "Atrapa 5 piezas en 8 segundos", run: jAtrapa },
  {
    n: "Reflejos",
    d: "Detén el marcador en la zona dorada (3 rondas)",
    run: jReflejos,
  },
  {
    n: "Memoria",
    d: "Encuentra las 3 parejas con máximo 5 fallos",
    run: jMemoria,
  },
];

function insert(it, el) {
  cur = it;
  el.classList.add("gone");
  const g = GAMES[Math.floor(Math.random() * GAMES.length)]; // juego al azar
  const sc = $("#screen");
  sc.innerHTML = `<div class="msg"><div style="width:${it.t === "coin" ? 70 : 105}px;margin:0 auto 8px;animation:pop .4s">${face(it, "a")}</div>¡Insertaste: <b>${it.n}</b>!<br>🎮 <b>${g.n}</b> · ${g.d}<br><button class="btn" id="go">¡JUGAR!</button></div>`;
  $("#go").onclick = () => play(it, el, g);
}

function play(it, el, g) {
  clearInterval(timer);
  const sc = $("#screen");
  sc.innerHTML = "";
  $("#s").textContent = 0;
  $("#t").textContent = "--";
  $("#bar").style.width = "100%";
  $("#bar").className = "";
  g.run(sc, it, (win) => finish(win, it, el));
}

// Siempre abre la información al terminar
function finish(win, it, el) {
  clearInterval(timer);
  if (!cur) return;
  cur = null;
  $("#screen").innerHTML =
    `<div class="msg" style="font-size:22px">${win ? "🎉 ¡Excelente!" : "😅 ¡Buen intento!"}<br>Abriendo la pieza…</div>`;
  if (win) burst();
  setTimeout(() => reveal(it, el), 900);
}

/* ---- Juego 1: Cazamonedas (tu juego actual) ---- */
function jAtrapa(sc, it, done) {
  let score = 0,
    t = 80,
    over = false;
  const T0 = 80;
  $("#t").textContent = "8.0";
  const spawn = () => {
    if (over) return;
    const b = document.createElement("div");
    b.className = "target piece";
    b.style.width = (it.t === "coin" ? 54 : 86) + "px";
    b.innerHTML = face(it, "a");
    b.style.left = Math.random() * (sc.clientWidth - 90) + "px";
    b.style.top = Math.random() * (sc.clientHeight - 60) + "px";
    b.onpointerdown = () => {
      if (over || b.classList.contains("hit")) return;
      b.classList.add("hit");
      setTimeout(() => b.remove(), 300);
      $("#s").textContent = ++score;
      if (score >= 5) end(true);
      else spawn();
    };
    sc.appendChild(b);
    setTimeout(() => {
      if (!over && b.isConnected && !b.classList.contains("hit")) {
        b.remove();
        spawn();
      }
    }, 1100);
  };
  spawn();
  spawn();
  timer = setInterval(() => {
    t--;
    $("#t").textContent = (t / 10).toFixed(1);
    $("#bar").style.width = (t / T0) * 100 + "%";
    if (t < 25) $("#bar").className = "low";
    if (t <= 0) end(false);
  }, 100);
  function end(win) {
    if (over) return;
    over = true;
    clearInterval(timer);
    if (win) {
      const tt = (T0 - t) / 10;
      if (best === null || tt < best) {
        best = tt;
        $("#rec").textContent = tt.toFixed(1) + "s";
        guardarProgreso();
      }
    }
    done(win);
  }
}

/* ---- Juego 2: Reflejos (3 rondas, gana con 2 aciertos) ---- */
function jReflejos(sc, it, done) {
  const speed = [1.6, 2.3, 3.2];
  let round = 0,
    hits = 0,
    x = 0,
    dir = 1,
    zl = 0,
    zw = 0,
    over = false;
  sc.innerHTML = `<div style="width:84%;text-align:center">
    <div class="msg" id="rmsg"></div>
    <div class="rbar"><div class="rzone" id="rz"></div><i class="rmk" id="rmk"></i></div>
    <button class="btn" id="rstop">¡YA!</button></div>`;
  const zone = $("#rz"),
    mk = $("#rmk"),
    msg = $("#rmsg");
  const newRound = () => {
    zw = 22 - round * 4; // la zona se hace más pequeña
    zl = 8 + Math.random() * (84 - zw);
    zone.style.left = zl + "%";
    zone.style.width = zw + "%";
    msg.innerHTML = `Ronda ${round + 1}/3 · Aciertos: ${hits}`;
  };
  newRound();
  timer = setInterval(() => {
    x += dir * speed[round];
    if (x >= 100) {
      x = 100;
      dir = -1;
    }
    if (x <= 0) {
      x = 0;
      dir = 1;
    }
    mk.style.left = x + "%";
  }, 16);
  $("#rstop").onclick = () => {
    if (over) return;
    if (x >= zl && x <= zl + zw) hits++;
    round++;
    if (round >= 3) {
      over = true;
      clearInterval(timer);
      done(hits >= 2);
    } else newRound();
  };
}

/* ---- Juego 3: Memoria (tu pieza + 2 piezas al azar) ---- */
function jMemoria(sc, it, done) {
  const others = ITEMS.filter((o) => o.id !== it.id)
    .sort(() => Math.random() - 0.5)
    .slice(0, 2);
  const deck = [it, ...others]
    .flatMap((o) => [o, o])
    .sort(() => Math.random() - 0.5);
  let first = null,
    lock = false,
    found = 0,
    fails = 0,
    over = false;
  sc.innerHTML = `<div style="width:92%"><div class="msg" id="mmsg"></div><div class="mgrid" id="mg"></div></div>`;
  const msg = $("#mmsg"),
    mg = $("#mg");
  const upd = () =>
    (msg.innerHTML = `Encuentra las 3 parejas · Fallos: ${fails}/5`);
  upd();
  deck.forEach((o) => {
    const c = document.createElement("div");
    c.className = "mcard";
    c.dataset.id = o.id;
    c.innerHTML = `<div class="mi"><div class="mf mb">?</div><div class="mf mfr">${face(o, "a")}</div></div>`;
    c.onclick = () => {
      if (lock || over || c.classList.contains("up")) return;
      c.classList.add("up");
      if (!first) {
        first = c;
        return;
      }
      if (first.dataset.id === c.dataset.id) {
        first = null;
        if (++found === 3) {
          over = true;
          setTimeout(() => done(true), 500);
        }
      } else {
        lock = true;
        fails++;
        upd();
        const a = first;
        first = null;
        setTimeout(() => {
          a.classList.remove("up");
          c.classList.remove("up");
          lock = false;
          if (fails >= 5) {
            over = true;
            done(false);
          }
        }, 800);
      }
    };
    mg.appendChild(c);
  });
}

const $ = (s) => document.querySelector(s);
const faceArt = (it, side) => {
  const [big, sm] = it[side === "a" ? "a" : "r"];
  if (it.t === "coin")
    return `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#3b2a4a"/><circle cx="50" cy="50" r="45" fill="${it.c}"/><circle cx="50" cy="50" r="37" fill="none" stroke="#3b2a4a" stroke-width="2" stroke-dasharray="3 3"/><ellipse cx="34" cy="28" rx="14" ry="7" fill="#fff" opacity=".35" transform="rotate(-30 34 28)"/><text x="50" y="${big.length > 2 ? 52 : 56}" text-anchor="middle" font-size="${big.length > 2 ? 24 : 30}" font-weight="800" fill="#3b2a4a">${big}</text><text x="50" y="74" text-anchor="middle" font-size="9" font-weight="800" fill="#3b2a4a">${sm}</text></svg>`;
  return `<svg viewBox="0 0 160 100"><rect x="2" y="2" width="156" height="96" rx="12" fill="#3b2a4a"/><rect x="7" y="7" width="146" height="86" rx="9" fill="${it.c}"/><rect x="13" y="13" width="134" height="74" rx="6" fill="none" stroke="#3b2a4a" stroke-width="2" stroke-dasharray="4 3"/><circle cx="46" cy="50" r="22" fill="#fff" opacity=".6" stroke="#3b2a4a" stroke-width="2"/><text x="46" y="58" text-anchor="middle" font-size="22">${side === "a" ? "🧑" : "✨"}</text><text x="108" y="48" text-anchor="middle" font-size="${big.length > 4 ? 17 : 20}" font-weight="800" fill="#3b2a4a">${big}</text><text x="108" y="66" text-anchor="middle" font-size="9" font-weight="800" fill="#3b2a4a">${sm}</text></svg>`;
};
const face = (it, side) => {
  const u0 = (IMAGENES[it.id] || {})[side];
  if (!u0) return faceArt(it, side);
  const u = /^(https?:|data:|\/)/.test(u0) ? u0 : CARPETA + u0;
  if (it.t === "coin") {
    return `<svg viewBox="0 0 100 100"><image href="${u}" x="2" y="2" width="96" height="96" preserveAspectRatio="xMidYMid meet"/></svg>`;
  }
  return `<svg viewBox="0 0 160 100"><image href="${u}" x="2" y="2" width="156" height="96" preserveAspectRatio="xMidYMid meet"/></svg>`;
};
const done = new Set();
let cur = null,
  timer = null;
const grid = $("#grid");
ITEMS.forEach((it) => {
  const d = document.createElement("div");
  d.className = "item " + it.t;
  d.dataset.id = it.id;
  d.innerHTML = face(it, "a") + '<span class="star">⭐</span>';
  grid.appendChild(d);
  d.addEventListener("pointerdown", (e) => {
    if (cur) return;
    e.preventDefault();
    const sx = e.clientX,
      sy = e.clientY;
    let g = null;
    const slot = $("#slot");
    const mv = (ev) => {
      if (
        !g &&
        e.pointerType !== "touch" &&
        Math.hypot(ev.clientX - sx, ev.clientY - sy) > 6
      ) {
        g = document.createElement("div");
        g.className = "ghost";
        g.innerHTML = face(it, "a");
        document.body.appendChild(g);
        d.classList.add("gone");
      }
      if (g) {
        g.style.left = ev.clientX - 50 + "px";
        g.style.top = ev.clientY - 40 + "px";
        const r = slot.getBoundingClientRect();
        slot.classList.toggle(
          "hot",
          ev.clientX > r.left - 30 &&
            ev.clientX < r.right + 30 &&
            ev.clientY > r.top - 60 &&
            ev.clientY < r.bottom + 30,
        );
      }
    };
    const up = (ev) => {
      removeEventListener("pointermove", mv);
      removeEventListener("pointerup", up);
      removeEventListener("pointercancel", cancel);
      const hot = slot.classList.contains("hot");
      slot.classList.remove("hot");
      if (g) {
        g.remove();
        d.classList.remove("gone");
      }
      if (!g || hot) insert(it, d);
    };
    const cancel = () => {
      // el navegador tomó el gesto (scroll horizontal): no insertar nada
      removeEventListener("pointermove", mv);
      removeEventListener("pointerup", up);
      removeEventListener("pointercancel", cancel);
      if (g) {
        g.remove();
        d.classList.remove("gone");
      }
      slot.classList.remove("hot");
    };
    addEventListener("pointermove", mv);
    addEventListener("pointerup", up);
    addEventListener("pointercancel", cancel);
  });
});
let best = null;
const trk = $("#grid");
let hov = false;
$("#pv").onclick = () => trk.scrollBy({ left: -200 });
$("#nx").onclick = () => trk.scrollBy({ left: 200 });
trk.onmouseenter = () => (hov = true);
trk.onmouseleave = () => (hov = false);
setInterval(() => {
  if (hov || cur) return;
  if (trk.scrollLeft + trk.clientWidth >= trk.scrollWidth - 4)
    trk.scrollTo({ left: 0 });
  else trk.scrollBy({ left: 200 });
}, 2600);

function burst() {
  for (let i = 0; i < 26; i++) {
    const c = document.createElement("div");
    c.className = "confetti";
    c.textContent = ["🪙", "⭐", "✨", "🎉"][i % 4];
    c.style.left = Math.random() * 100 + "vw";
    c.style.animationDelay = Math.random() * 0.6 + "s";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 3200);
  }
}
function reveal(it, el) {
  done.add(it.id);
  guardarProgreso();
  el.classList.add("done");
  el.classList.remove("gone");
  $("#cnt").textContent = done.size;
  $("#panel").innerHTML =
    `<h2 style="margin:0 0 10px;text-align:center">${it.n}</h2>
<div class="flip" id="fl"><div class="in"><div class="f">${face(it, "a")}</div><div class="f r">${face(it, "r")}</div></div></div>
<div class="hint">👆 Toca la pieza para ver anverso y reverso</div>
<div class="facts"><div class="fact"><b>Fecha</b><span>${it.date}</span></div><div class="fact"><b>Autor</b><span>${it.by}</span></div><div class="fact"><b>Historia</b><span>${it.h}</span></div><div class="fact"><b>Curiosidad</b><span>${it.cu}</span></div></div>
<div style="text-align:center"><button class="btn" id="cl">¡Seguir jugando!</button></div>`;
  $("#fl").onclick = (e) => e.currentTarget.classList.toggle("back");
  $("#cl").onclick = close;
  $("#modal").classList.add("on");
  if (done.size === ITEMS.length) setTimeout(burst, 800);
}
function close() {
  $("#modal").classList.remove("on");
  $("#screen").innerHTML =
    done.size === ITEMS.length
      ? '<div class="msg">🏆 ¡Completaste la colección!</div>'
      : '<div class="msg">Elige otra pieza para jugar 👇</div>';
  $("#t").textContent = "--";
  $("#s").textContent = 0;
}
$("#modal").addEventListener("click", (e) => {
  if (e.target.id === "modal") close();
});
(() => {
  /* en teléfono el collage de fondo era demasiado grande para la pantalla: billetes de 240 px borrosos tapaban el título.
     Ahora: menos piezas, más pequeñas y más tenues, sin el filtro ondulado (#wob, que además es muy pesado de dibujar)
     y ninguna detrás del título. */
  const movil = innerWidth < 600;
  const bg = $("#bg"),
    n = movil ? 10 : 30,
    ps = [];
  for (let i = 0; i < n; i++) {
    const it = ITEMS[i % ITEMS.length],
      z = Math.random(),
      w = movil
        ? it.t === "coin" ? 34 + z * 40 : 70 + z * 60
        : it.t === "coin" ? 50 + z * 90 : 90 + z * 150;
    const p = document.createElement("div");
    p.className = "p";
    const top = movil ? 34 + Math.random() * 66 : Math.random() * 100 - 5,
      op = movil ? 0.16 + z * 0.24 : 0.25 + z * 0.4,
      fl = movil ? (z < 0.5 ? "blur(1.5px)" : "none") : z < 0.4 ? "url(#wob) blur(2.5px)" : z < 0.7 ? "blur(1px)" : "none";
    p.style.cssText = `width:${w}px;left:${Math.random() * 100 - 5}%;top:${top}%;opacity:${op};z-index:${Math.round(z * 10)};filter:${fl};transform:rotateX(${Math.random() * 24 - 12}deg) rotateY(${Math.random() * 24 - 12}deg) rotateZ(${Math.random() * 20 - 10}deg) skewX(${Math.random() * 6 - 3}deg)`;
    p.innerHTML = face(it, Math.random() < 0.5 ? "a" : "r");
    p.firstChild.style.animation = `drift ${5 + Math.random() * 6}s ease-in-out ${-Math.random() * 8}s infinite`;
    bg.appendChild(p);
    ps.push([p, z]);
  }
  let mx = 0,
    my = 0;
  const upd = () =>
    ps.forEach(
      ([p, z]) =>
        (p.style.translate = `${mx * z * 50}px ${my * z * 50 - scrollY * z * 0.35}px`),
    );
  addEventListener("pointermove", (e) => {
    mx = e.clientX / innerWidth - 0.5;
    my = e.clientY / innerHeight - 0.5;
    upd();
  });
  addEventListener("scroll", upd, { passive: true });
  upd();
})();

//MUSICA

/* ===== MÚSICA DE FONDO (sin controles) ===== */
const MUSICA_CARPETA = "assets/musica/";
const CANCIONES = ["cancion1.mp3", "cancion2.mp3", "cancion3.mp3"]; // tus nombres exactos
const MEZCLAR = false; // true = orden aleatorio
const VOLUMEN = 0.7; // de 0 a 1

const audio = new Audio();
audio.volume = VOLUMEN;
audio.preload = "auto";
let idx = MEZCLAR ? Math.floor(Math.random() * CANCIONES.length) : 0;
let fallos = 0;

function cargar(i) {
  idx =
    MEZCLAR && CANCIONES.length > 1
      ? Math.floor(Math.random() * CANCIONES.length)
      : (i + CANCIONES.length) % CANCIONES.length;
  audio.src = MUSICA_CARPETA + encodeURI(CANCIONES[idx]);
}
function sonar() {
  audio
    .play()
    .then(() => (fallos = 0))
    .catch(() => {});
}
function siguiente() {
  cargar(idx + 1);
  sonar();
}

cargar(idx);
audio.addEventListener("ended", siguiente); // al terminar pasa a la siguiente; tras la última vuelve a la primera
audio.addEventListener("error", () => {
  // si un archivo falla, salta al siguiente
  if (++fallos < CANCIONES.length) siguiente();
});

// Intenta arrancar de una vez. Si el navegador lo bloquea, arranca en la primera interacción
sonar();
["pointerdown", "keydown", "touchstart"].forEach((ev) =>
  addEventListener(
    ev,
    () => {
      if (audio.paused) sonar();
    },
    { once: true },
  ),
);

// Buena práctica: silencio al salir de la pestaña, y continúa al volver
document.addEventListener("visibilitychange", () => {
  if (document.hidden) audio.pause();
  else sonar();
});
/* ===== PROGRESO GUARDADO EN EL NAVEGADOR (localStorage) =====
   Guarda: piezas descubiertas, mejor tiempo de Cazamonedas y récord de la burbuja.
   Si el navegador bloquea el almacenamiento (modo privado), el sitio sigue funcionando. */
const CLAVE_PROGRESO = "museoMoneda:progreso:v1";
function leerProgreso() {
  try {
    const raw = localStorage.getItem(CLAVE_PROGRESO);
    const o = raw ? JSON.parse(raw) : {};
    return o && typeof o === "object" ? o : {};
  } catch (_) {
    return {};
  }
}
function guardarProgreso(extra) {
  try {
    const o = Object.assign(
      leerProgreso(),
      { v: 1, done: [...done], best: best, t: Date.now() },
      extra || {},
    );
    localStorage.setItem(CLAVE_PROGRESO, JSON.stringify(o));
  } catch (_) {}
}
(() => {
  const s = leerProgreso();
  const validos = new Set(ITEMS.map((i) => i.id));
  (Array.isArray(s.done) ? s.done : []).forEach((id) => {
    if (validos.has(id)) done.add(id);
  });
  document.querySelectorAll(".grid .item").forEach((el) => {
    if (done.has(el.dataset.id)) el.classList.add("done");
  });
  $("#cnt").textContent = done.size;
  if (typeof s.best === "number") {
    best = s.best;
    $("#rec").textContent = best.toFixed(1) + "s";
  }
  if (done.size === ITEMS.length)
    $("#screen").innerHTML =
      '<div class="msg">🏆 ¡Completaste la colección!</div>';
  else if (done.size > 0)
    $("#screen").innerHTML =
      `<div class="msg">¡Qué bueno verte de nuevo! Llevas ${done.size} de ${ITEMS.length} piezas. Elige otra para seguir 👇</div>`;

  const rb = $("#reset-progress");
  if (rb)
    rb.onclick = () => {
      if (!confirm("¿Borrar tu progreso guardado en este dispositivo?")) return;
      done.clear();
      best = null;
      document
        .querySelectorAll(".item.done")
        .forEach((e) => e.classList.remove("done"));
      $("#cnt").textContent = 0;
      $("#rec").textContent = "--";
      const gb = $("#g-best");
      if (gb) gb.textContent = "--";
      try {
        localStorage.removeItem(CLAVE_PROGRESO);
      } catch (_) {}
      $("#screen").innerHTML =
        '<div class="msg">Progreso borrado. ¡A empezar de nuevo! 👇</div>';
    };
})();

/* ===== RETO FINAL: LA BURBUJA DE BILLETES (Matter.js) =====
   Billetes aleatorios rebotan dentro de una burbuja. Siempre está el de $10.000
   (Virginia Gutiérrez de Pineda). Hay que sacarlo de la burbuja y soltarlo en la
   ranura de la derecha para ver la noticia. */
(() => {
  const field = $("#bfield");
  if (!field || typeof Matter === "undefined") return;

  const { Engine, Bodies, Body, Composite, Events } = Matter;
  const TARGET_ID = "billete_10000_virginia_gutierrez_2016";
  const CAT_NOTE = 1,
    CAT_WALL = 2;
  const MASK_NORMAL = CAT_NOTE | CAT_WALL;

  const slot = $("#bslot"),
    slit = $("#bslit");
  const elTime = $("#g-time"),
    elFails = $("#g-fails"),
    toast = $("#g-toast");
  const newsModal = $("#news-modal");
  const target = ITEMS.find((i) => i.id === TARGET_ID);
  if (!target) return;

  let engine = null,
    walls = [],
    bills = [];
  let S = 0,
    R = 0;
  let won = false,
    fails = 0,
    t0 = 0,
    tick = null,
    hintTimer = null,
    toastTimer = null,
    drag = null;

  const rand = (a, b) => a + Math.random() * (b - a);
  const shuffle = (a) => {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const mostrarMejor = () => {
    const m = leerProgreso().bubbleBest;
    if (elBest)
      elBest.textContent = typeof m === "number" ? m.toFixed(1) + "s" : "--";
  };
  const elBest = $("#g-best");
  mostrarMejor();

  // Tarjeta del objetivo
  $("#g-timg").innerHTML = face(target, "a");
  $("#g-tname").textContent = target.n;

  function say(html) {
    toast.innerHTML = html;
    toast.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("on"), 3500);
  }

  /* ---------- Burbuja (pared circular hecha de segmentos) ---------- */
  function buildWalls() {
    if (walls.length) Composite.remove(engine.world, walls);
    const N = 48,
      th = 140,
      rad = R + th / 2,
      len = ((2 * Math.PI * rad) / N) * 1.3;
    walls = [];
    for (let i = 0; i < N; i++) {
      const a = (i * 2 * Math.PI) / N;
      walls.push(
        Bodies.rectangle(
          R + Math.cos(a) * rad,
          R + Math.sin(a) * rad,
          th,
          len,
          {
            isStatic: true,
            angle: a,
            restitution: 1,
            friction: 0,
            collisionFilter: { category: CAT_WALL, mask: CAT_NOTE },
          },
        ),
      );
    }
    Composite.add(engine.world, walls);
  }

  /* ---------- Billetes ---------- */
  function addBill(it, i, n) {
    const isTarget = it.id === TARGET_ID;
    const w = Math.max(54, Math.min(96, S * 0.24)),
      h = w * 0.625;
    // posición inicial en espiral para que no nazcan encimados
    const ang = i * 2.399963,
      rr = R * 0.72 * Math.sqrt((i + 0.5) / n);
    const body = Bodies.rectangle(
      R + Math.cos(ang) * rr,
      R + Math.sin(ang) * rr,
      w,
      h,
      {
        restitution: 1,
        friction: 0,
        frictionStatic: 0,
        frictionAir: 0,
        density: 0.001,
        chamfer: { radius: 3 },
        collisionFilter: { category: CAT_NOTE, mask: MASK_NORMAL },
      },
    );
    const v = rand(2, 4),
      a = rand(0, Math.PI * 2);
    Body.setVelocity(body, { x: Math.cos(a) * v, y: Math.sin(a) * v });
    Body.setAngle(body, rand(-0.6, 0.6));
    Body.setAngularVelocity(body, rand(-0.03, 0.03));

    const el = document.createElement("div");
    el.className = "gb" + (isTarget ? " is-target" : "");
    el.style.width = w + "px";
    el.innerHTML = face(it, isTarget ? "a" : Math.random() < 0.5 ? "a" : "r");
    field.appendChild(el);
    Composite.add(engine.world, body);

    const b = { body, el, it, w, h, gone: false, isTarget };
    el._b = b;
    bills.push(b);
  }

  // Mantiene los billetes rebotando (sin perder ni ganar demasiada energía)
  function keepMoving() {
    for (const b of bills) {
      if (b.gone || (drag && drag.bill === b)) continue;
      const p = b.body.position,
        v = b.body.velocity;
      const sp = Math.hypot(v.x, v.y);
      if (sp < 1.8) {
        const k = sp > 0.01 ? 1.8 / sp : 0;
        Body.setVelocity(
          b.body,
          k ? { x: v.x * k, y: v.y * k } : { x: 1.8, y: 0 },
        );
      } else if (sp > 6) {
        Body.setVelocity(b.body, { x: (v.x * 6) / sp, y: (v.y * 6) / sp });
      }
      Body.setAngularVelocity(b.body, b.body.angularVelocity * 0.98);
      // seguro anti-escape
      const dx = p.x - R,
        dy = p.y - R,
        d = Math.hypot(dx, dy);
      if (d > R - 4) {
        const k = (R - b.w / 2) / d;
        Body.setPosition(b.body, { x: R + dx * k, y: R + dy * k });
        Body.setVelocity(b.body, { x: (-dx / d) * 2.5, y: (-dy / d) * 2.5 });
      }
    }
  }

  function relocate(b) {
    const a = rand(0, Math.PI * 2),
      rr = rand(0, R * 0.35);
    Body.setPosition(b.body, {
      x: R + Math.cos(a) * rr,
      y: R + Math.sin(a) * rr,
    });
    const v = rand(2, 3.5),
      a2 = rand(0, Math.PI * 2);
    Body.setVelocity(b.body, { x: Math.cos(a2) * v, y: Math.sin(a2) * v });
  }

  /* ---------- Inicio / reinicio ---------- */
  function init() {
    clearInterval(tick);
    clearTimeout(hintTimer);
    if (engine) {
      Events.off(engine);
      Composite.clear(engine.world, false);
      Engine.clear(engine);
    }
    field.querySelectorAll(".gb").forEach((e) => e.remove());
    bills = [];
    drag = null;
    won = false;
    fails = 0;

    S = field.clientWidth;
    R = S / 2;
    engine = Engine.create();
    engine.gravity.x = 0;
    engine.gravity.y = 0;
    buildWalls();

    const pool = shuffle(
      ITEMS.filter((i) => i.t === "note" && i.id !== TARGET_ID),
    );
    const decoys = pool.slice(0, S < 300 ? 7 : S < 420 ? 11 : 15);
    const all = shuffle([target, ...decoys]); // el de $10.000 SIEMPRE está
    all.forEach((it, i) => addBill(it, i, all.length));
    Events.on(engine, "beforeUpdate", keepMoving);

    elFails.textContent = "0";
    elTime.textContent = "0.0";
    slot.classList.remove("hot", "swallow", "shake");
    toast.classList.remove("on");
    t0 = performance.now();
    tick = setInterval(() => {
      elTime.textContent = ((performance.now() - t0) / 1000).toFixed(1);
    }, 100);
    hintTimer = setTimeout(showHint, 25000); // pista automática a los 25 s
  }

  function showHint() {
    const b = bills.find((x) => x.isTarget && !x.gone);
    if (!b || won) return;
    b.el.classList.add("glow");
    say(
      "💡 <b>Pista:</b> el de $10.000 es de tonos rojos y muestra a una antropóloga junto a una rana y una Victoria regia.",
    );
  }

  /* ---------- Arrastrar ---------- */
  function overSlot(x, y) {
    const r = slot.getBoundingClientRect(),
      m = 22;
    return (
      x > r.left - m && x < r.right + m && y > r.top - m && y < r.bottom + m
    );
  }

  field.addEventListener("pointerdown", (e) => {
    if (won || drag) return;
    const el = e.target.closest(".gb");
    if (!el || !el._b) return;
    e.preventDefault();
    const b = el._b,
      r = field.getBoundingClientRect();
    const px = e.clientX - r.left,
      py = e.clientY - r.top;
    drag = {
      bill: b,
      id: e.pointerId,
      ox: px - b.body.position.x,
      oy: py - b.body.position.y,
      px,
      py,
      cx: e.clientX,
      cy: e.clientY,
      sx: e.clientX,
      sy: e.clientY,
      vx: 0,
      vy: 0,
      t: performance.now(),
    };
    b.body.collisionFilter.mask = 0; // mientras lo agarras atraviesa la pared de la burbuja
    el.classList.add("drag");
    try {
      el.setPointerCapture(e.pointerId);
    } catch (_) {}
  });

  addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const r = field.getBoundingClientRect();
    drag.px = e.clientX - r.left;
    drag.py = e.clientY - r.top;
    drag.cx = e.clientX;
    drag.cy = e.clientY;
    slot.classList.toggle("hot", overSlot(e.clientX, e.clientY));
  });
  addEventListener("pointerup", endDrag);
  addEventListener("pointercancel", endDrag);

  function updateDrag() {
    const b = drag.bill,
      p = b.body.position;
    const tx = drag.px - drag.ox,
      ty = drag.py - drag.oy;
    const nx = p.x + (tx - p.x) * 0.5,
      ny = p.y + (ty - p.y) * 0.5;
    drag.vx = drag.vx * 0.5 + (nx - p.x) * 0.5;
    drag.vy = drag.vy * 0.5 + (ny - p.y) * 0.5;
    Body.setPosition(b.body, { x: nx, y: ny });
    Body.setVelocity(b.body, { x: 0, y: 0 });
    Body.setAngle(b.body, b.body.angle * 0.85);
    Body.setAngularVelocity(b.body, 0);
  }

  function endDrag(e) {
    if (!drag || (e && e.pointerId !== drag.id)) return;
    const d = drag;
    drag = null;
    const b = d.bill;
    b.el.classList.remove("drag");
    slot.classList.remove("hot");

    const tap =
      Math.hypot(d.cx - d.sx, d.cy - d.sy) < 6 && performance.now() - d.t < 400;
    const r = field.getBoundingClientRect(),
      p = b.body.position;
    const inSlot =
      !tap && (overSlot(d.cx, d.cy) || overSlot(r.left + p.x, r.top + p.y));

    if (inSlot) return b.isTarget ? win(b) : reject(b);

    b.body.collisionFilter.mask = MASK_NORMAL;
    if (tap) say(`👆 Ese es: <b>${b.it.n}</b>`);

    const dx = p.x - R,
      dy = p.y - R,
      dist = Math.hypot(dx, dy);
    if (dist > R) {
      // lo soltaste fuera de la burbuja y no en la ranura: vuelve adentro
      relocate(b);
      if (!tap) say("Suéltalo justo sobre la ranura de la derecha 👉");
      return;
    }
    const lim = R - b.w / 2 - 2;
    if (dist > lim) {
      const k = lim / dist;
      Body.setPosition(b.body, { x: R + dx * k, y: R + dy * k });
    }
    const sp = Math.hypot(d.vx, d.vy),
      k = sp > 6 ? 6 / sp : 1;
    Body.setVelocity(b.body, { x: d.vx * k, y: d.vy * k });
  }

  /* ---------- Resultado ---------- */
  function reject(b) {
    fails++;
    elFails.textContent = fails;
    slot.classList.remove("shake");
    void slot.offsetWidth;
    slot.classList.add("shake");
    b.body.collisionFilter.mask = MASK_NORMAL;
    relocate(b);
    say(
      `❌ Ese es <b>${b.it.n}</b>. Busca el billete de <b>Virginia Gutiérrez de Pineda</b> ($10.000).`,
    );
  }

  function win(b) {
    won = true;
    clearInterval(tick);
    clearTimeout(hintTimer);
    b.gone = true;
    Composite.remove(engine.world, b.body);
    b.el.classList.remove("glow");

    const fr = field.getBoundingClientRect(),
      sr = slit.getBoundingClientRect();
    const tx = sr.left + sr.width / 2 - fr.left - b.w / 2,
      ty = sr.top + sr.height / 2 - fr.top - b.h / 2;
    b.el.style.transition =
      "transform .55s cubic-bezier(.5,0,.8,.4), opacity .55s";
    b.el.style.transform = `translate3d(${tx}px,${ty}px,0) rotate(0rad) scale(.2,.9)`;
    b.el.style.opacity = "0";
    slot.classList.add("swallow");

    const secs = (performance.now() - t0) / 1000;
    elTime.textContent = secs.toFixed(1);
    const prev = leerProgreso().bubbleBest;
    const record = typeof prev !== "number" || secs < prev;
    const wins = (leerProgreso().bubbleWins || 0) + 1;
    guardarProgreso(
      record ? { bubbleBest: secs, bubbleWins: wins } : { bubbleWins: wins },
    );
    mostrarMejor();
    setTimeout(() => {
      burst();
      showNews(secs, record && typeof prev === "number");
    }, 750);
  }

  function showNews(secs, nuevoRecord) {
    $("#news-stats").textContent =
      `⏱️ Lo lograste en ${secs.toFixed(1)} s · ❌ Intentos fallidos: ${fails}` +
      (nuevoRecord ? " · 🏆 ¡Nuevo récord!" : "");
    newsModal.classList.add("on");
  }
  function closeNews() {
    newsModal.classList.remove("on");
  }
  $("#news-again").onclick = () => {
    closeNews();
    init();
  };
  $("#news-close").onclick = closeNews;
  newsModal.addEventListener("click", (e) => {
    if (e.target === newsModal) closeNews();
  });

  $("#g-reset").onclick = init;
  $("#g-hint").onclick = showHint;

  /* ---------- Bucle de física y dibujo ---------- */
  let last = performance.now();
  (function loop(t) {
    const dt = Math.min(t - last, 32);
    last = t;
    if (engine) {
      if (drag) updateDrag();
      Engine.update(engine, dt);
      for (const b of bills) {
        if (b.gone) continue;
        const { x, y } = b.body.position;
        b.el.style.transform = `translate3d(${x - b.w / 2}px, ${y - b.h / 2}px, 0) rotate(${b.body.angle}rad)`;
      }
    }
    requestAnimationFrame(loop);
  })(last);

  /* ---------- Responsive: si cambia el tamaño de la burbuja ---------- */
  let rt = null;
  new ResizeObserver(() => {
    clearTimeout(rt);
    rt = setTimeout(() => {
      const w = field.clientWidth;
      if (!w) return;
      if (!S || Math.abs(w - S) / S > 0.1) init();
      else if (engine) {
        S = w;
        R = w / 2;
        buildWalls();
      }
    }, 200);
  }).observe(field);

  if (field.clientWidth) init();
})();

/* ===== LABORATORIO DE AUTENTICIDAD ($50.000 ACTUALIZADO) ===== */
(() => {
  const inspector = $("#bill-inspector");
  if (!inspector) return;

  const card = $("#bill-card");
  const img = $("#bill-img");
  const pinsWrap = $("#bill-pins");
  const glare = $("#fx-glare");
  const birdFx = $(".fx-hummingbird");

  // Pega aquí los nombres de tus imágenes UV cuando las tengas en assets/billetes/
  const RUTAS_BILLETE = {
    a: {
      normal: "assets/billetes/Billete_50000_pesos_Gabriel.jpg",
      uv: "assets/billetes/Billete_50000_pesos_Gabriel_UV.png", // <-- tu foto UV anverso
    },
    r: {
      normal: "assets/billetes/Billete_50000_pesos_Gabriel_Reverso.jpg",
      uv: "assets/billetes/Billete_50000_pesos_Gabriel_Reverso_UV.jpg", // <-- tu foto UV reverso
    },
  };

  const PUNTOS = [
    // ===== ANVERSO (5 PUNTOS) =====
    {
      id: "relieve",
      lado: "a",
      x: 68,
      y: 46,
      modo: "normal",
      paso: "1 · MIRE Y TOQUE (Relieve en alto contraste)",
      titulo: "Retrato de Gabriel García Márquez y textos en alto relieve",
      desc: "Pasa la yema de los dedos sobre el rostro del escritor, el número «50», las firmas y el texto «BANCO DE LA REPÚBLICA». En todo billete auténtico estas zonas tienen relieve perceptible al tacto.",
      tip: "En los falsos impresos en impresora común, la superficie se siente completamente lisa y sin textura.",
    },
    {
      id: "colibri",
      lado: "a",
      x: 34,
      y: 34,
      modo: "normal",
      paso: "2 · GIRE (Tinta de cambio de color)",
      titulo: "Colibrí picando una flor (Verde a Azul)",
      desc: "Inclina el billete (pasa el cursor sobre la imagen para probarlo). El colibrí presenta un efecto óptico brillante que cambia de color verde a azul.",
      tip: "Todos los billetes de la familia actual tienen una figura que cambia de color al inclinarlos.",
    },
    {
      id: "marca_agua",
      lado: "a",
      x: 19,
      y: 50,
      modo: "trasluz",
      paso: "3 · LEVANTE (Marca de agua a trasluz)",
      titulo: "Rostro de Gabo y número «50» visibles a trasluz",
      desc: "Al poner el billete contra la luz, en la zona izquierda aparece con nitidez el rostro de Gabriel García Márquez con efecto tridimensional y el número «50».",
      tip: "En un billete falso la marca de agua suele estar impresa encima y se nota sin necesidad de luz trasera.",
    },
    {
      id: "hilo",
      lado: "a",
      x: 39,
      y: 65,
      modo: "trasluz",
      paso: "4 · LEVANTE Y GIRE (Hilo de seguridad)",
      titulo: "Cinta de seguridad con texto «BRC» y silueta de caracol",
      desc: "Al girarlo cambia de tono cobrizo a verde, y al levantarlo a trasluz se observa como una cinta continua con las siglas «BRC» y la silueta de un caracol.",
      tip: "Verifica que la cinta esté incrustada dentro del papel algodón y no pegada por encima.",
    },
    {
      id: "uv",
      lado: "a",
      x: 78,
      y: 22,
      modo: "uv",
      paso: "5 · COMPRUEBE (Reacción a luz ultravioleta)",
      titulo: "Fibrillas y tintas fluorescentes bajo luz UV",
      desc: "Bajo luz ultravioleta el papel algodón permanece oscuro, mientras que pequeñas fibrillas repartidas al azar, el hilo, la serie y detalles gráficos brillan en amarillo y verde.",
      tip: "El papel común de oficina brilla en tono blanco/azulado bajo luz UV; el billete auténtico no.",
    },

    // ===== REVERSO (4 PUNTOS) =====
    {
      id: "reverso_relieve",
      lado: "r",
      x: 46,
      y: 52,
      modo: "normal",
      paso: "6 · MIRE Y TOQUE (Ciudad Perdida y Tayrona)",
      titulo: "Ciudad Perdida e indígenas Tayrona en alto relieve",
      desc: "En el centro del reverso se aprecian las terrazas de Ciudad Perdida (Sierra Nevada de Santa Marta) y dos indígenas Tayrona con trazo fino y relieve palpable en el grabado principal.",
      tip: "Las líneas del grabado deben verse nítidas y continuas; en billetes falsos se ven borrosas o hechas de puntos.",
    },
    {
      id: "reverso_microtexto",
      lado: "r",
      x: 68,
      y: 68,
      modo: "normal",
      paso: "7 · COMPRUEBE CON LUPA (Microtextos del Nobel)",
      titulo: "Fragmentos de «La soledad de América Latina» en microtexto",
      desc: "En varias franjas y líneas del reverso están impresos en tamaño microscópico fragmentos del discurso de aceptación del Premio Nobel de Literatura de Gabriel García Márquez y el texto «BRC».",
      tip: "Con una lupa de aumento se leen las palabras con total claridad; las impresoras falsas no logran definir letras tan pequeñas.",
    },
    {
      id: "reverso_trasluz",
      lado: "r",
      x: 81,
      y: 48,
      modo: "trasluz",
      paso: "8 · LEVANTE (Imagen coincidente y marca de agua)",
      titulo: "Caracol burgao coincidente y marca de agua por detrás",
      desc: "Al mirar el reverso a trasluz, la figura del caracol burgao y el texto «BRC» de la esquina superior completan exactamente las partes impresas en el anverso, y se observa la marca de agua de Gabo.",
      tip: "Si las mitades del caracol o de las letras «BRC» no encajan con precisión milimétrica a trasluz, es falso.",
    },
    {
      id: "reverso_uv",
      lado: "r",
      x: 28,
      y: 36,
      modo: "uv",
      paso: "9 · COMPRUEBE (Fluorescencia UV en el reverso)",
      titulo: "Fibrillas y zonas fluorescentes traseras bajo luz UV",
      desc: "Al iluminar el reverso con luz ultravioleta, el fondo del papel permanece opaco mientras destellan fibrillas de seguridad y elementos gráficos en tonos verde y amarillo neón.",
      tip: "Comprueba siempre ambas caras bajo luz UV: en falsificaciones suele brillar todo el papel o faltar la fluorescencia trasera.",
    },
  ];

  let ladoActual = "a";
  let modoActual = "normal";
  const verificados = new Set();

  function actualizarImagen() {
    const rutas = RUTAS_BILLETE[ladoActual];
    if (modoActual === "uv" && rutas.uv) {
      img.onerror = () => {
        img.onerror = null;
        img.src = rutas.normal; // si aún no has guardado la foto UV, usa la normal sin romperse
      };
      img.src = rutas.uv;
    } else {
      img.onerror = null;
      img.src = rutas.normal;
    }
  }

  function setModo(modo) {
    modoActual = modo;
    inspector.className = "bill-inspector mode-" + modo;
    document.querySelectorAll(".lab-mode").forEach((b) => {
      b.classList.toggle("active", b.dataset.mode === modo);
    });
    actualizarImagen();
  }

  function renderPins() {
    pinsWrap.innerHTML = "";
    PUNTOS.filter((p) => p.lado === ladoActual).forEach((p, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bill-pin" + (verificados.has(p.id) ? " checked" : "");
      btn.dataset.id = p.id;
      btn.style.left = p.x + "%";
      btn.style.top = p.y + "%";
      btn.textContent = idx + 1;
      btn.title = p.titulo;
      btn.onclick = () => seleccionarPunto(p, btn);
      pinsWrap.appendChild(btn);
    });
  }

  function seleccionarPunto(p, btnEl, conservarModo = false) {
    if (ladoActual !== p.lado) {
      ladoActual = p.lado;
      renderPins();
      btnEl = pinsWrap.querySelector(`[data-id="${p.id}"]`);
    }
    if (!conservarModo) {
      setModo(p.modo);
    } else {
      actualizarImagen();
    }

    verificados.add(p.id);
    $("#lab-cnt").textContent = verificados.size;

    document
      .querySelectorAll(".bill-pin")
      .forEach((b) => b.classList.remove("selected"));
    if (btnEl) btnEl.classList.add("selected", "checked");

    $("#lab-step").textContent = p.paso;
    $("#lab-title").textContent = p.titulo;
    $("#lab-desc").textContent = p.desc;
    $("#lab-tip").innerHTML = `💡 <b>¿Cómo detectar un falso?</b> ${p.tip}`;
  }

  // Voltear entre anverso y reverso conservando el modo de luz actual (Normal, Trasluz o UV)
  $("#lab-flip").onclick = () => {
    ladoActual = ladoActual === "a" ? "r" : "a";
    actualizarImagen();
    renderPins();
    const puntoAcorde =
      PUNTOS.find((p) => p.lado === ladoActual && p.modo === modoActual) ||
      PUNTOS.find((p) => p.lado === ladoActual);
    if (puntoAcorde) {
      const btn = pinsWrap.querySelector(`[data-id="${puntoAcorde.id}"]`);
      seleccionarPunto(puntoAcorde, btn, true); // true = NO cambia tu modo de luz actual
    }
  };

  // Botones de luz (Normal / Trasluz / UV)
  document.querySelectorAll(".lab-mode").forEach((btn) => {
    btn.onclick = () => setModo(btn.dataset.mode);
  });

  // Voltear entre anverso y reverso
  $("#lab-flip").onclick = () => {
    ladoActual = ladoActual === "a" ? "r" : "a";
    actualizarImagen();
    renderPins();
    const primeroDelLado = PUNTOS.find((p) => p.lado === ladoActual);
    if (primeroDelLado) seleccionarPunto(primeroDelLado, pinsWrap.firstChild);
  };

  // Clic en las tarjetas de los 5 pasos universales
  document.querySelectorAll(".step-card").forEach((cardStep) => {
    cardStep.onclick = () => {
      const target = PUNTOS.find((p) => p.id === cardStep.dataset.jump);
      if (target) {
        seleccionarPunto(target);
        inspector.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    };
  });

  // Inclinación 3D al mover el cursor/dedo
  inspector.addEventListener("pointermove", (e) => {
    // En pantallas táctiles evitamos la inclinación 3D: puede provocar
    // movimientos involuntarios mientras el usuario intenta tocar los pines.
    if (e.pointerType === "touch") return;

    const r = card.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `rotateY(${nx * 16}deg) rotateX(${-ny * 14}deg)`;
    glare.style.opacity = "1";
    glare.style.background = `linear-gradient(${115 + nx * 60}deg, transparent 25%, rgba(255,255,255,0.28) 50%, transparent 75%)`;
    if (birdFx && ladoActual === "a" && modoActual === "normal") {
      birdFx.style.opacity = "0.85";
      birdFx.style.filter = `hue-rotate(${Math.round(nx * 140)}deg) brightness(1.3)`;
    }
  });

  inspector.addEventListener("pointerleave", () => {
    card.style.transform = "rotateY(0deg) rotateX(0deg)";
    glare.style.opacity = "0";
    if (birdFx) birdFx.style.opacity = "0.25";
  });

  renderPins();
})();

/* ===== AVISO AL SALIR: invita a completar toda la colección ===== */
(() => {
  const HOME =
    "https://sergioandresruizf-source.github.io/Museos_Bogota_Historia/";
  const modal = $("#exit-modal"),
    back = $("#back-btn");
  if (!modal) return;

  let permitir = false, // true cuando la persona confirma que quiere salir
    trampa = false, // true cuando ya agregamos la entrada extra al historial
    viaHistorial = false; // true si el aviso salió por el botón "atrás" del celular

  const total = () => ITEMS.length;
  const completo = () => done.size >= total();

  function render() {
    const n = done.size,
      t = total(),
      falta = t - n;
    let txt;
    if (n === 0)
      txt = `Todavía no has descubierto ninguna de las ${t} piezas. ¡Elige una de la vitrina, supera el reto y conoce su historia!`;
    else if (falta <= 10)
      txt = `¡Estás a solo ${falta} piezas de completar la colección! Sería una pena parar justo ahora.`;
    else if (n >= t / 2)
      txt = `¡Ya pasaste la mitad! Te faltan ${falta} piezas para completar las ${t}. La colección completa te está esperando.`;
    else
      txt = `Llevas ${n} de ${t} piezas. Cada una guarda una historia distinta de la moneda colombiana y aún te faltan ${falta} por descubrir.`;
    $("#exit-msg").textContent = txt;
    $("#exit-count").textContent = `${n} / ${t} piezas descubiertas ⭐`;
    $("#exit-bar").style.width = Math.round((n / t) * 100) + "%";
  }
  function abrir() {
    render();
    modal.classList.add("on");
    const stay = $("#exit-stay");
    if (stay) stay.focus();
  }
  function cerrar() {
    modal.classList.remove("on");
  }

  // Botón fijo "Volver": si la colección no está completa, pregunta antes
  if (back)
    back.addEventListener("click", (e) => {
      if (completo()) return; // colección completa: sale sin preguntar
      e.preventDefault();
      viaHistorial = false;
      abrir();
    });

  $("#exit-stay").onclick = cerrar;
  $("#exit-leave").onclick = () => {
    permitir = true;
    cerrar();
    if (viaHistorial) {
      history.go(-2); // deshace la entrada extra y vuelve a la página anterior
      setTimeout(() => (location.href = HOME), 600); // por si no había historial
    } else {
      location.href = HOME;
    }
  };
  modal.addEventListener("click", (e) => {
    if (e.target === modal) cerrar();
  });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("on")) cerrar();
  });

  // Cerrar pestaña, recargar o escribir otra dirección: aviso nativo del navegador
  // (los navegadores no permiten personalizar su texto)
  addEventListener("beforeunload", (e) => {
    if (permitir || completo()) return;
    e.preventDefault();
    e.returnValue = "";
    return "";
  });

  // Botón/gesto "atrás" del celular: muestra nuestro aviso en vez de salir directo
  const armar = () => {
    if (trampa) return;
    trampa = true;
    history.pushState({ museo: 1 }, "", location.href);
  };
  ["pointerdown", "keydown", "touchstart"].forEach((ev) =>
    addEventListener(ev, armar, { once: true, passive: true }),
  );
  addEventListener("popstate", () => {
    if (!trampa || permitir || completo()) return;
    history.pushState({ museo: 1 }, "", location.href);
    viaHistorial = true;
    abrir();
  });
})();

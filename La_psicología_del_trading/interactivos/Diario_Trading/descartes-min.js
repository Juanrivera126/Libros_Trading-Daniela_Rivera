/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

// create the descartesJS object
window.descartesJS = window.descartesJS || {};

// create the babel object
window.babel = ((babel) => {
  babel["no"] = babel["ez"] = babel["non"] = babel["não"] = babel["falso"] = babel["false"] = babel["fals"] = babel["gezurra"] = babel["faux"] = babel["fals"] = "false";
  babel["sí"] = babel["yes"] = babel["bai"] = babel["oui"] = babel["si"] = babel["sim"] = babel["verdadero"] = babel["true"] = babel["veritable"] = babel["egia"] = babel["vrai"] = babel["verdadeiro"] = babel["veritable"] = "true";
  babel["negro"] = babel["black"] = babel["negre"] = babel["beltza"] = babel["noir"] = babel["preto"] = babel["#000000"] = "#000000";
  babel["maxenta"] = babel["magenta"] = babel["#ff00ff"] = "#ff00ff";
  babel["azul"] = babel["blue"] = babel["blau"] = babel["urdina"] = babel["bleu"] = babel["#0000ff"] = "#0000ff";
  babel["turquesa"] = babel["cyan"] = babel["turkesa"] = babel["turquoise"] = babel["#00ffff"] = "#00ffff";
  babel["verde"] = babel["green"] = babel["verd"] = babel["berdea"] = babel["vert"] = babel["#00ff00"] = "#00ff00";
  babel["amarillo"] = babel["yellow"] = babel["groc"] = babel["horia"] = babel["jaune"] = babel["amarelo"] = babel["#ffff00"] = "#ffff00";
  babel["naranja"] = babel["orange"] = babel["taronja"] = babel["laranja"] = babel["laranxa"] = babel["#ffc800"] = "#ffc800";
  babel["rojo"] = babel["red"] = babel["vermell"] = babel["gorria"] = babel["rouge"] = babel["vermello"] = babel["vermelho"] = babel["#ff0000"] = "#ff0000";
  babel["pink"] = babel["rosa"] = babel["arrosa"] = babel["rose"] = babel["#ffafaf"] = "#ffafaf";
  babel["grisObscuro"] = babel["darkGray"] = babel["grisFosc"] = babel["gris iluna"] = babel["grisObscur"] = babel["grisEscuro"] = babel["cinzaEscuro"] = babel["#404040"] = "#404040";
  babel["gris"] = babel["gray"] = babel["grisa"] = babel["cinza"] = babel["#808080"] = "#808080";
  babel["grisClaro"] = babel["lightGray"] = babel["grisClar"] = babel["gris argia"] = babel["grisClair"] = babel["cinzaClaro"] = babel["#c0c0c0"] = "#c0c0c0";
  babel["blanco"] = babel["white"] = babel["blanc"] = babel["zuria"] = babel["branco"] = babel["#ffffff"] = "#ffffff";
  babel["escala"] = babel["scale"] = babel["eskala"] = babel["échelle"] = "scale";
  babel["nombre"] = babel["name"] = babel["nom"] = babel["izena"] = babel["nome"] = "name";
  babel["ikusgai"] = babel["visível"] = babel["visible"] = "visible";
  babel["rastro"] = babel["trace"] = babel["rastre"] = babel["arrastoa"] = "trace";
  babel["fondo"] = babel["background"] = babel["fons"] = babel["hondoa"] = babel["fond"] = babel["fundo"] = "background";

  babel["parámetro"] = babel["parameter"] = babel["parametroa"] = babel["parâmetro"] = babel["paràmetre"] = "parameter";
  babel["sucesión"] = babel["sequence"] = babel["successió"] = babel["segida"] = babel["succession"] = babel["seqüência"] = "sequence";
  babel["tamaño"] = babel["size"] = babel["neurria"] = babel["taille"] = babel["tamanho"] = babel["grandària"] = "size";
  babel["decimales"] = babel["decimals"] = babel["hamartarra"] = babel["décimales"] = babel["decimais"] = "decimals";
  babel["red"] = babel["net"] = babel["xarxa"] = babel["sarea"] = babel["réseau"] = babel["rede"] = babel["malha"] = "net";
  babel["red10"] = babel["net10"] = babel["xarxa10"] = babel["sarea10"] = babel["réseau10"] = babel["rede10"] = babel["malha10"] = "net10";
  babel["ejes"] = babel["axes"] = babel["eixos"] = babel["ardatzak"] = babel["eixes"] = "axes";

  //////////////////////////////
  // configuration buttons
  //////////////////////////////
  babel["créditos"] = babel["about"] = babel["crèdits"] = babel["kreditoak"] = babel["crédits"] = babel["sobre"] = "about";
  babel["config"] = babel["konfig"] = babel["configuração"] = "config";
  babel["inicio"] = babel["init"] = babel["inici"] = babel["hasiera"] = babel["commencement"] = babel["início"] = "init";
  babel["limpiar"] = babel["clear"] = babel["neteja"] = babel["ezabatu"] = babel["nettoye"] = babel["limpar"] = "clear";

  //////////////////////////////
  babel["incr"] = babel["gehi"] = babel["incremento"] = "incr";
  babel["min"] = babel["inf"] = "min";
  babel["max"] = babel["sup"] = babel["máx"] = "max";
  babel["relleno"] = babel["fill"] = babel["ple"] = babel["betea"] = babel["plein"] = babel["recheo"] = babel["preencher"] = "fill";
  babel["relleno+"] = babel["fill+"] = babel["ple+"] = babel["betea+"] = babel["plein+"] = babel["recheo+"] = babel["preencher+"] = babel["fillP"] = "fillP";
  babel["relleno-"] = babel["fill-"] = babel["ple-"] = babel["betea-"] = babel["plein-"] = babel["recheo-"] = babel["preencher-"] = babel["fillM"] = "fillM";
  babel["flecha"] = babel["arrow"] = babel["fletxa"] = babel["gezia"] = babel["flèche"] = babel["frecha"] = babel["seta"] = "arrow";
  babel["punta"] = babel["spear"] = babel["muturra"] = babel["pointe"] = babel["ponta"] = "spear";
  babel["región"] = babel["region"] = babel["regió"] = babel["eskualde"] = babel["région"] = babel["rexión"] = babel["região"] = "region";
  babel["norte"] = babel["north"] = babel["nord"] = babel["ipar"] = "north";
  babel["sur"] = babel["south"] = babel["sud"] = babel["hego"] = babel["sul"] = "south";
  babel["este"] = babel["east"] = babel["est"] = babel["ekialde"] = babel["leste"] = "east";
  babel["oeste"] = babel["west"] = babel["oest"] = babel["hegoalde"] = babel["ouest"] = "west";
  babel["exterior"] = babel["external"] = babel["kanpoalde"] = babel["externo"] = "external";
  babel["expresión"] = babel["expresion"] = babel["expresió"] = babel["adierazpen"] = babel["expressão"] = "expresion";
  babel["tipo"] = babel["type"] = babel["tipus"] = babel["mota"] = "type";
  babel["posición"] = babel["position"] = babel["posició"] = babel["posizio"] = babel["posição"] = "position";
  babel["constricción"] = babel["constraint"] = babel["constricció"] = babel["beharte"] = babel["constriction"] = babel["constrición"] = babel["restrição"] = "constraint";
  babel["valor"] = babel["value"] = babel["balio"] = babel["valeur"] = "value";
  babel["ecuación"] = babel["equation"] = babel["equació"] = babel["ekuazio"] = babel["équation"] = babel["equação"] = "equation";
  babel["curva"] = babel["curve"] = babel["corba"] = babel["kurba"] = babel["courbe"] = "curve";
  babel["texto"] = babel["text"] = babel["testu"] = babel["texte"] = babel["testua"] = "text";
  babel["punto"] = babel["point"] = babel["punt"] = babel["puntu"] = babel["ponto"] = babel["dot"] = "point";
  babel["segmento"] = babel["segment"] = babel["zuzenki"] = "segment";
  babel["arco"] = babel["arc"] = babel["arku"] = "arc";
  babel["polígono"] = babel["polygon"] = babel["polígon"] = babel["poligono"] = babel["polygone"] = "polygon";
  babel["imagen"] = babel["image"] = babel["imatge"] = babel["irudi"] = babel["imaxe"] = babel["imagem"] = babel["bg_image"] = babel["irudia"] = babel["imagem_de_fundo"] = babel["irundia"] = "image";
  babel["Versión"] = babel["Version"] = babel["Versió"] = babel["Versão"] = babel["version"] = "version";
  babel["Idioma"] = babel["Language"] = babel["Hizkuntza"] = babel["Langue"] = babel["language"] = "language";
  babel["O.x"] = "O.x";
  babel["O.y"] = "O.y";
  babel["Botones"] = babel["Buttons"] = babel["Botons"] = babel["Botoiak"] = babel["Boutons"] = babel["Botóns"] = babel["Botões"] = babel["Botons"] = "Buttons";
  babel["Animación"] = babel["Animation"] = babel["Animació"] = babel["Animazio"] = babel["Animação"] = "Animation";
  babel["constante"] = babel["constant"] = babel["Konstante"] = "constant";
  babel["fuente"] = babel["font"] = babel["iturri"] = babel["source"] = babel["fonte"] = "font";
  babel["numérico"] = babel["numeric"] = babel["numèric"] = babel["zenbakizko"] = babel["numérique"] = "numeric";
  babel["gráfico"] = babel["graphic"] = babel["gràfic"] = babel["grafiko"] = babel["graphique"] = "graphic";
  babel["hacer"] = babel["do"] = babel["fer"] = babel["egin"] = babel["faire"] = babel["facer"] = babel["fazer"] = babel["doExpr"] = "doExpr";
  babel["mientras"] = babel["while"] = babel["mentre"] = babel["bitartean"] = babel["tandis que"] = babel["mentres"] = babel["enquanto"] = babel["whileExpr"] = "whileExpr";
  babel["evaluar"] = babel["evaluate"] = babel["avalua"] = babel["ebaluatu"] = babel["évaluer"] = babel["avaliar"] = "evaluate";
  babel["variable"] = babel["aldagaia"] = babel["variável"] = "variable";
  babel["función"] = babel["function"] = babel["funció"] = babel["funtzio"] = babel["fonction"] = babel["função"] = "function";
  babel["algoritmo"] = babel["algorithm"] = babel["algorisme"] = babel["algorithme"] = "algorithm";
  babel["vector"] = babel["array"] = babel["bektore"] = babel["vecteur"] = babel["matriz"] = "array";
  babel["dibujar-si"] = babel["draw-if"] = babel["marraztu-baldin"] = babel["dessiner-si"] = babel["debuxar-se"] = babel["desenhar-se"] = babel["dibuixa-si"] = babel["drawif"] = "drawif";
  babel["dominio"] = babel["range"] = babel["domini"] = babel["izate-eremua"] = babel["domain"] = babel["domínio"] = "range";
  babel["pausa"] = babel["delay"] = babel["eten"] = "delay";
  babel["eje-x"] = babel["x-axis"] = babel["eix-x"] = babel["x-ardatza"] = babel["axe-x"] = babel["eixe-x"] = babel["eixo-x"] = babel["x_axis"] = "x_axis";
  babel["eje-y"] = babel["y-axis"] = babel["eix-y"] = babel["y-ardatza"] = babel["axe-y"] = babel["eixe-y"] = babel["eixo-y"] = babel["y_axis"] = "y_axis";
  babel["números"] = babel["numbers"] = babel["nombres"] = babel["zenbakiak"] = "numbers";
  babel["exponencial-si"] = babel["exponential-if"] = babel["esponentzial-baldin"] = babel["exponentiel-si"] = babel["exponencial-se"] = babel["exponentialif"] = "exponentialif";
  babel["familia"] = babel["family"] = babel["família"] = babel["famille"] = "family";
  babel["intervalo"] = babel["interval"] = babel["tarte"] = babel["intervalle"] = "interval";
  babel["pasos"] = babel["steps"] = babel["passos"] = babel["pausoak"] = babel["pas"] = "steps";
  babel["centro"] = babel["center"] = babel["centre"] = babel["zentro"] = "center";
  babel["radio"] = babel["radius"] = babel["radi"] = babel["erradio"] = babel["rayon"] = babel["raio"] = "radius";
  babel["fin"] = babel["end"] = babel["fi"] = babel["bukaera"] = babel["fim"] = "end";
  babel["una-sola-vez"] = babel["only-once"] = babel["una-sola-vegada"] = babel["behin-bakarrik"] = babel["une-seule-fois"] = babel["unha-soa-vez"] = babel["apenas-uma-vez"] = babel["onlyOnce"] = "onlyOnce";
  babel["siempre"] = babel["always"] = babel["sempre"] = babel["beti"] = babel["toujours"] = "always";
  babel["color-int"] = babel["int-colour"] = babel["barruko-kolore"] = babel["couleur-int"] = babel["cor-int"] = babel["colorInt"] = "colorInt";
  babel["repetir"] = babel["loop"] = babel["repeteix"] = babel["errepikatu"] = babel["répéter"] = "loop";
  babel["controles"] = babel["controls"] = babel["kontrolak"] = babel["contrôles"] = babel["controis"] = "controls";
  babel["animar"] = babel["animate"] = babel["anima"] = babel["animatu"] = babel["animer"] = "animate";
  babel["auto"] = "auto";
  babel["y"] = babel["top"] = "y";
  babel["espacio"] = babel["space"] = babel["espai"] = babel["espazio"] = babel["espace"] = babel["espazo"] = babel["espaço"] = "space";
  babel["Nu"] = "Nu";
  babel["Nv"] = "Nv";
  babel["alto"] = babel["height"] = babel["alt"] = babel["altu"] = babel["haut"] = babel["altura"] = babel["alçada"] = babel["hauteur"] = babel["alto"] = "height";
  babel["ancho"] = babel["depth"] = babel["amplada"] = babel["zabalera"] = babel["largeur"] = babel["profundidade"] = babel["amplada"] = babel["width"] = babel["ample"] = babel["large"] = babel["largura"] = "width";
  babel["largo"] = babel["length"] = babel["llargada"] = babel["luzera"] = babel["longueur"] = babel["longo"] = babel["comprimento"] = babel["llargada"] = "length";
  babel["color_reverso"] = babel["backcolor"] = babel["color_revers"] = babel["atzealde kolorea"] = babel["couleur_revers"] = babel["cor_reverso"] = babel["cor_de_fundo"] = "backcolor";
  babel["aristas"] = babel["edges"] = babel["arestes"] = babel["ertzak"] = babel["arêtes"] = babel["arestas"] = "edges";
  babel["rotini"] = babel["inirot"] = "inirot";
  babel["posini"] = babel["inipos"] = "inipos";
  babel["triángulo"] = babel["triangle"] = babel["hirukia"] = babel["triângulo"] = "triangle";
  babel["cara"] = babel["face"] = babel["aurpegi"] = "face";
  babel["polireg"] = babel["regpoly"] = babel["polígonoRegular"] = "polireg";
  babel["superficie"] = babel["surface"] = babel["superfície"] = babel["azalera"] = "surface";
  babel["cubo"] = babel["cube"] = babel["cub"] = babel["kubo"] = "cube";
  babel["paralelepípedo"] = babel["box"] = babel["paral·lelepípede"] = babel["paralelepipedo"] = babel["parallélépipède"] = "box";
  babel["cono"] = babel["cone"] = babel["con"] = babel["kono"] = babel["cône"] = "cone";
  babel["cilindro"] = babel["cylinder"] = babel["cilindre"] = babel["zilindro"] = babel["cylindre"] = "cylinder";
  babel["esfera"] = babel["sphere"] = babel["sphère"] = "sphere";
  babel["tetraedro"] = babel["tetrahedron"] = babel["tetraedre"] = babel["tétraèdre"] = "tetrahedron";
  babel["octaedro"] = babel["octahedron"] = babel["octaedre"] = babel["oktaedro"] = babel["octaèdre"] = "octahedron";
  babel["dodecaedro"] = babel["dodecahedron"] = babel["dodecaedre"] = babel["dodekaedro"] = babel["dodécaèdre"] = "dodecahedron";
  babel["icosaedro"] = babel["icosahedron"] = babel["icosaedre"] = babel["ikosaedro"] = babel["icosaèdre"] = "icosahedron";
  babel["elipsoide"] = babel["ellipsoid"] = babel["el·lipsoide"] = babel["ellipsoïde"] = babel["elipsóide"] = "ellipsoid";
  babel["macro"] = babel["makro"] = "macro";
  babel["id"] = "id";
  babel["modelo"] = babel["model"] = babel["eredu"] = babel["modèle"] = "model";
  babel["color"] = babel["kolore"] = babel["couleur"] = babel["cor"] = babel["colour"] = babel["kolorea"] = "color";
  babel["luz"] = babel["light"] = babel["llum"] = babel["argia"] = babel["lumière"] = "light";
  babel["metal"] = babel["metall"] = babel["métal"] = "metal";
  babel["alambre"] = babel["wire"] = babel["filferro"] = babel["alanbre"] = babel["fil de fer"] = babel["arame"] = "wire";
  babel["cortar"] = babel["split"] = babel["talla"] = babel["moztu"] = babel["couper"] = babel["dividir"] = "split";
  babel["despliegue"] = babel["render"] = babel["desplegament"] = babel["zabaltze"] = babel["dèploiement"] = babel["despregamento"] = babel["processar"] = "render";
  babel["orden"] = babel["sort"] = babel["ordre"] = babel["ordena"] = babel["orde"] = babel["ordenar"] = "sort";
  babel["pintor"] = babel["painter"] = babel["margolari"] = babel["peintre"] = "painter";
  babel["trazado de rayos"] = babel["ray trace"] = babel["traçat de raigs"] = babel["izpi trazadura"] = babel["trace de rayons"] = babel["trazado de raios"] = babel["traçado de raios"] = babel["raytrace"] = "raytrace";
  babel["despl_imagen"] = babel["bg_display"] = babel["despl_imatge"] = babel["irudi desplazamendu"] = babel["despl_image"] = babel["despr_imaxe"] = babel["apresentação_de_imagem"] = "bg_display";
  babel["arr-izq"] = babel["topleft"] = babel["dalt-esq"] = babel["goi-ezk"] = babel["au-dessus-gau"] = babel["arr-esq"] = babel["acima-esquerda"] = "topleft";
  babel["expand."] = babel["stretch"] = babel["hedatu"] = babel["expandir "] = "stretch";
  babel["mosaico"] = babel["patch"] = babel["mosaic"] = babel["mosaiko"] = babel["mosaïque"] = "patch";
  babel["centrada"] = babel["zentratu"] = babel["centrée"] = babel["centrado"] = babel["imgcenter"] = "imgcenter";
  babel["archivo"] = babel["file"] = babel["fitxer"] = babel["artxibo"] = babel["fichier"] = babel["arquivo"] = "file";
  babel["filas_norte"] = babel["rows_north"] = babel["files_nord"] = babel["HTML kodea"] = babel["files_nord"] = babel["filas_norte"] = babel["linhas_norte"] = babel["files_nord"] = babel["rowsNorth"] = "rowsNorth";
  babel["filas_sur"] = babel["rows_south"] = babel["files_sud"] = babel["ipar_lerro"] = babel["files_sud"] = babel["filas_sur"] = babel["linhas_sul"] = babel["files_sud"] = babel["rowsSouth"] = "rowsSouth";
  babel["ancho_este"] = babel["width_east"] = babel["ample_est"] = babel["hego_lerro"] = babel["ample_est"] = babel["ancho_leste"] = babel["largura_leste"] = babel["ample_est"] = babel["widthEast"] = "widthEast";
  babel["ancho_oeste"] = babel["width_west"] = babel["ample_oest"] = babel["ekialde_zabalera"] = babel["ample_ouest"] = babel["ancho_oeste"] = babel["largura_oeste"] = babel["ample_oest"] = babel["widthWest"] = "widthWest";
  babel["fijo"] = babel["fixed"] = babel["fix"] = babel["hegoalde_zabalera"] = babel["fixe"] = babel["fixo"] = "fixed";
  babel["Reiniciar Animación"] = babel["Init Animation"] = babel["Reinicia Animació"] = babel["finko"] = babel["Recommencer l'Animation"] = babel["Reiniciar Animação"] = babel["initAnimation"] = "initAnimation";
  babel["Explicación"] = babel["Explanation"] = babel["Azalpena"] = babel["Explication"] = babel["Explicação"] = babel["Explicació"] = "Explanation";
  babel["tooltip"] = babel["dica"] = "tooltip";
  babel["discreto"] = babel["discrete"] = babel["discret"] = babel["diskretu"] = "discrete";
  babel["interfaz"] = babel["gui"] = babel["interfície"] = babel["interfaze"] = babel["interface"] = "gui";
  babel["pulsador"] = babel["spinner"] = babel["polsador"] = babel["pultsadore"] = babel["bouton"] = "spinner";
  babel["campo de texto"] = babel["textfield"] = babel["camp de text"] = babel["testu esarrua"] = babel["champ de texte"] = "textfield";
  babel["menú"] = babel["choice"] = babel["menu"] = babel["escolha"] = "menu";
  babel["barra"] = babel["scrollbar"] = babel["barre"] = "scrollbar";
  babel["opciones"] = babel["options"] = babel["opcions"] = babel["aukerak"] = babel["opcións"] = babel["opções"] = "options";
  babel["interior"] = babel["barruko"] = babel["intérieur"] = "interior";
  babel["condición"] = babel["condition"] = babel["condició"] = babel["baldintza"] = babel["condição"] = "condition";
  babel["acción"] = babel["action"] = babel["acció"] = babel["ekintza"] = babel["ação"] = "action";
  babel["evento"] = babel["event"] = babel["esdeveniment"] = babel["gertaera"] = babel["événement"] = "event";
  babel["abrir URL"] = babel["open URL"] = babel["obre URL"] = babel["URL zabaldu"] = babel["ouvrir URL"] = babel["openURL"] = "openURL";
  babel["abrir Escena"] = babel["open Scene"] = babel["obre Escena"] = babel["eszena zabaldu"] = babel["ouvrir Escena"] = babel["abrir Cena"] = babel["openScene"] = "openScene";
  babel["botón"] = babel["button"] = babel["botó"] = babel["botoi"] = babel["bouton"] = babel["botão"] = "button";
  babel["mensaje"] = babel["message"] = babel["mezua"] = babel["mensaxe"] = babel["mensagem"] = babel["missatge"] = "message";
  babel["alternar"] = babel["alternate"] = babel["alterna"] = babel["txandakatu"] = babel["alterner"] = "alternate";
  babel["ejecución"] = babel["execution"] = babel["execució"] = babel["gauzatze"] = babel["exécution"] = babel["execución"] = babel["execução"] = "execution";
  babel["calcular"] = babel["calculate"] = babel["calcula"] = babel["kalkulatu"] = babel["calculer"] = "calculate";
  babel["coord_abs"] = babel["abs_coord"] = babel["koor_abs"] = "abs_coord";
  babel["negrita"] = babel["bold"] = babel["negreta"] = babel["lodi"] = babel["caractère gras"] = babel["negra"] = babel["negrito"] = "bold";
  babel["cursiva"] = babel["italics"] = babel["etzana"] = babel["italique"] = babel["itálico"] = "italics";
  babel["subrayada"] = babel["underlined"] = babel["subratllat"] = babel["azpimarratua"] = babel["soulignement"] = babel["subliñada"] = babel["sublinhado"] = "underlined";
  babel["pos_mensajes"] = babel["msg_pos"] = babel["pos_missatges"] = babel["mezuen_pos"] = babel["pos_messages"] = babel["pos_mensaxes"] = "msg_pos";
  babel["izquierda"] = babel["left"] = babel["esquerra"] = babel["eskerrean"] = babel["gauche"] = babel["esquerda"] = babel["esquerda"] = babel["esquerra"] = babel["x"] = "x";
  babel["derecha"] = babel["right"] = babel["dreta"] = babel["eskuinan"] = babel["droite"] = babel["dereita"] = babel["direita"] = babel["dreta"] = "right";
  babel["sensible_a_los_movimientos_del_ratón"] = babel["sensitive_to_mouse_movements"] = babel["sensible_als_moviments_del_ratolí"] = babel["xagu mugimenduarekiko sentikorra"] = babel["sensible_aux_mouvements_du_souris"] = babel["sensible_aos_movementos_do_rato"] = babel["sensível_aos_movimentos_do_mouse"] = "sensitive_to_mouse_movements";
  babel["reproducir"] = babel["play"] = babel["reprodueix"] = babel["erreproduzitu"] = babel["reproduire"] = babel["reproduzir"] = babel["playAudio"] = "playAudio";
  babel["activo-si"] = babel["active-if"] = babel["actiu-si"] = babel["altiboa-baldin"] = babel["actif-si"] = babel["activo-se"] = babel["ativo-se"] = babel["activeif"] = "activeif";
  babel["rotfin"] = babel["finrot"] = babel["bukrot"] = babel["endrot"] = "endrot";
  babel["posfin"] = babel["finpos"] = babel["bukpos"] = babel["endpos"] = "endpos";
  babel["editable"] = babel["editagarria"] = babel["editável"] = "editable";
  babel["R2"] = "2D";
  babel["R3"] = "3D";
  babel["vectores"] = babel["bektoreak"] = babel["vecteurs"] = babel["vetores"] = babel["vectors"] = "vectors";
  babel["fuente puntos"] = babel["font size"] = babel["font punts"] = babel["puntu iturria"] = babel["source points"] = babel["fonte puntos"] = babel["fonte pontos"] = babel["font_size"] = "font_size";
  babel["escenario"] = babel["scenario"] = babel["escenari"] = babel["agertoki"] = babel["scène"] = babel["cenário"] = "scenario";
  babel["cID"] = "cID";
  babel["matriz"] = babel["matrix"] = babel["matriu"] = babel["matrice"] = "matrix";
  babel["filas"] = babel["rows"] = babel["files"] = "rows";
  babel["columnas"] = babel["columns"] = babel["colonnes"] = "columns";
  babel["solo_texto"] = babel["only_text"] = babel["seulement_texte"] = babel["só_texto"] = babel["tan_sols_texte"] = babel["onlyText"] = "onlyText";
  babel["respuesta"] = babel["answer"] = "answer";
  babel["peso"] = babel["weight"] = babel["pes"] = "weight";
  babel["decimal_symbol"] = babel["signo decimal"] = babel["decimal symbol"] = "decimal_symbol";
  babel["info"] = "info";
  
  ////////////////////////
  //  new options added
  babel["library"] = "library";

  babel["color_contorn_text"] = babel["color_text_border"] = babel["color_borde_texto"] = babel["muga_testuaren_kolorea"] = babel["couleur_contour_texte"] = babel["cor_borde_texto"] = babel["colore_bordo_testo"] = babel["cor_borda_texto"] = babel["color_contorn_text"] = babel["border"] = "border";
  babel["video"] = babel["vidéo"] = "video";
  babel["audio"] = babel["àudio"] = "audio"; 
  babel["autoplay"] = "autoplay";
  babel["poster"] = "poster";
  babel["opacidad"] = babel["opacity"] = babel["opacité"] = babel["opacitat"] = babel["opacidade"] = "opacity";
  babel["alinear"] = babel["align"] = babel["aliñar"] = babel["aligner"] = "align";
  babel["anchor"] = "anchor";
  babel["a_left"] = "left";
  babel["a_center"] = "center";
  babel["a_right"] = "right";
  babel["a_justify"] = "justify";
  babel["a_top_left"] = "top_left";
  babel["a_top_center"] = "top_center";
  babel["a_top_right"] = "top_right";
  babel["a_center_left"] = "center_left";
  babel["a_center_center"] = "center_center";
  babel["a_center_right"] = "center_right";
  babel["a_bottom_left"] = "bottom_left";
  babel["a_bottom_center"] = "bottom_center";
  babel["a_bottom_right"] = "bottom_right";
  babel["malla"] = babel["mesh"] = "mesh";
  babel["local"] = babel["Local"] = "local";
  babel["rectangle"] = babel["rectángulo"] = "rectangle";
  babel["lineDash"] = "lineDash";
  babel["solid"] = "solid";
  babel["dot"] = "dot";
  babel["dash"] = "dash";
  babel["dash_dot"] = "dash_dot";

  babel["offset_dist"] = "offset_dist";
  babel["offset_angle"] = "offset_angle";

  babel["flat"] = "flat";
  babel["borderColor"] = "borderColor";
  babel["text_align"] = "text_align";
  babel["image_align"] = "image_align";

  babel["checkbox"] = "checkbox";
  babel["torus"] = babel["toro"] = "torus";
  babel["R"] = "R";
  babel["r"] = "r";
  babel["border_radius"] = "border_radius";
  babel["radio_group"] = "radio_group";
  babel["font_family"] = "font_family";
  babel["resizable"] = "resizable";

  babel["slider"] = "slider";

  // extra
  babel["antialias"] = "antialias";
  babel["image_loader"] = "image_loader";
  babel["expand"] = "expand";
  babel["cover"] = babel["cubrir"] = "cover";
  babel["fit"] = babel["escalar"] = "fit";
  babel["code"] = "code";
  babel["doc"] = "doc";
  babel["image_dec"] = "image_dec";
  babel["image_inc"] = "image_inc";
  babel["btn_pos"] = "btn_pos";

  babel["border_width"] = "border_width";
  babel["border_color"] = "border_color";

  babel["v_left"] = "v_left";
  babel["v_right"] = "v_right";
  babel["h_left"] = "h_left";
  babel["h_right"] = "h_right";
  babel["h_left_right"] = "h_left_right";

  babel["label_color"] = "label_color";
  babel["label_text_color"] = "label_text_color";

  babel["shadowColor"] = "shadowColor";
  babel["shadowBlur"] = "shadowBlur";
  babel["shadowOffsetX"] = "shadowOffsetX";
  babel["shadowOffsetY"] = "shadowOffsetY";
  babel["border_size"] = "border_size";

  babel["clip"] = "clip";
  babel["keyboard"] = "keyboard";
  babel["kblayout"] = "kblayout";
  babel["kbexp"] = "kbexp";

  babel["extra_style"] = "extra_style";

  return babel;
})({});

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  descartesJS.addSymbolFont = function(sheet) {
    /**
     * Symbols font
     */
    const symbolFont = 
    "d09GMgABAAAAACC8AA4AAAAAQdQAACBiAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP0ZGVE0cGhwGVgCGJAgEEQgK5XDRZQuBfAABNgIkA4N0BCAFhAcHiUMb2jUzo+asFpuIKs41yH+dYA6Z8wW+7NFmDDsKC3MK7+fwU0PNCmWs3S1J3iVHHMIT8BDJ1xCQ/zqbc80NvY3nnh+hsU9yD2CbHWUgImIUShuJStigAhaKTLEag5mFOcWo6cyt3eai3LQXpV+9tbqoX9V/Q1NNLk75oQ4rSCaI5sDmcrubFJA8oGVZYUlZdnVlDeTRmvJ/8mNOfSnFSYEh8FmGLi0nzRDsvEucfLTbjy2PMB0BWFJhBKcP5xWjbbdkSPlBVCRwWyBjGMYQe/7ULId8KOFD/cG53TzkhXIgZNVhtt29dI70rDzMWevzY2L4/6/51uUJvJ6knCJnEY7vCrVuj6fjV9333mQybyYTmnyYwAecJsXk55yUiPQiJSkQpaeqjoTZU7WaQaj16CorK+wKt55ArZBmdUhqAfuG09zCIETbH4/hfIciLUNnMf76cOqDq2pPmKdWAICIwiPd+cel1g/leLeKJ9YBfm1Y74hjCA0AWRuxxdzfBmAA5km6A8SRXRzqlay2HzmA6eSDNoG9YOMpfPYz8s68EBKgHMvB9MxDcx+pbRlIU1BvFwlmRe6VEScNPSCFRVSf2xh4lGGlT+63prCpSOoa6haqJZVB5VCHvd2zXvYq9Vca0FbQNtBoNDYtkJZDK6J1ZjTHc4XuQOcw5/oi8xfmDWuljYlNzv//g4AyXO579htT3Dg22Ug1tw14otOSr1J/vOFAW0fbSbNZXSqtkNaS4ezL5U2n0322f7Sl2RjA3erBvwFuuH5v3XAdC1831v5c+9f617rXStfiNRtgjbXmsmYPsGa6hgW4++TubwAAdw/e5d/lAgDc2nNrBwDATSNAAAAIFQkAAECp2MeT29YFAKAy0qIdHhqx62zbZ64JgJamDSuaDlzrpAtPz0RQ9CmbEJl2MmPOwkbixJwl4sIHS/Et9fQTQarjHWU2iRIt9a5p0mXIlNVEAWLZcuSX7QAFCouLVFgQqVJ9itSo3XWsA4hSEIAAYojJYT8/dgRA+QhelKROsshuJLle8IRAu3v4AA4gepjw63Rw4Bcm/whiWew3qQx/cecs+MVi9MOKWG+44XH20tiIL0PWS3ABpeUmKAi5tt2RMBCbhMbiz0JZ4EC/WIQ9TzkUNxXYUSy6FyTY0DCCJAWNR2G0JPAXvgaMk4tT7njKGrLnqYdp0QKtcd+OdhKNNtqC1coRzn7UTlqN81uPFQZ9NRqr03MRh8dpOQcaHbbdzNmRau7ubmrqw3FyrBw1tFDc9TjDQJtOWoRuvEcDE3GExCDoGpWG4VktLY/VOI9j1IPiQSRuAdW1SEGZSvBQ0Zpf8gPVoC0NN5trQYYZMkppEyFv+gc1mXD63ShMV2EYhdIcEFaiteyOmqOpJxyUAoRSCJiFvhZeCIVZcQS0cEiNFG04POwV4YgSKgZ/ZmzaFQX5sZQ4wxIqBuS6KGMcekpnXMPQKots37675uj+i2eFILZLSLga6RgqcqhzTtZdOiX7UL2lXYGtDiuKK8RLbFWaBKhhC0HKoxOx7xNblAWDc8RlMFSIuvg8Jz4cJQgH9cbdXiISUiahA3F69n8l4Bz0FaStXnW2S3BH04/ffA7n1JEOGjFidxYfie3eHdHrc6T4KudDgBJSAnvfn83+L2YZ4mfNrUcaIOAcih0kdt+yw2j4Uqyj7fcTO2nV0UPCjB1pt49CZH/ri3YGVB7DKV7PztOCi0+pLtY60hpw6i6BmgTKZGX1jFMnOKie2KqpkvAJXgoVqYWkQrcZOgpiv6+Pc3pq0Gsjziy/+9y8+K5luvzWZPQCfEGuQoIltB/U57Qz06zhNXcBvDG204e3YnegztF05ES/M8qbvas9d6Cuds8ODGZK1HQXMLWPqriJNuKnXv6Bc6Q5dbRUrA7kMjSq3BP/3vH7rytf2dEtECkJU6i3ib0Yj1oKN5tbGqlHzMXfkRJLtaHAnYaO/9QUJqv42kj3M22omEi4fPv2eUTsGuSra/KUPCa7yI+k2U63KoKBQUaLnHIcHu3Z6fbCD2DtKnVefpr0XCENOF/0jGUprryI9t5AI6h9+jIKxwFeETZMZfrYPWAnDSpE4/Dzc8E5hLQ1fM4nrbKOrqv9cNlB0tpOYqsDqMzYhZuvCTN0hV2bEiiOB/M6o6BwKyWWuvmPxOvQ//HH912XqNgRmHrz5UuBLU0VNgstQ04cetFuUxDI5gCUhDJIPJl82h4qqSLxehu0s8pRvye1L66wOkAtsTCTtMgvI2qxCDuvHVyDSyqwS7R24XJACeGMHeRCSZTmu1IkCKi0lSd2FfB2HM5HGKjuQ62ToJ+NoOPSAaCpjUMf4nxg1dFVtYSDbfN5AwooPjwiCU3xkkqdXX9C1csO2klsie+J+Vr7JS6HP9BtTNW4J8aCj+tok1ZYkdR5olZ4a5pwuRPc2Dsj4UXo4zP94KYOGilWE7VZNIUbmI8p03gUxwntHrWvhjqMraGTw27oTAFNBZoVCFKDRHPyIInwwSLWi7CsUbikOBJukl/Ew3t/bZ1K6ryIPc/VU4dtb2JaQquWOJDi/83cqpWfEY1gGvRi32ujAY0ymp1C9JwUrw6OAlBp4vvOVCp1fdpPiv0ZUUAoBt9i37AF5sMVXUp2odZhRhsIoLZd1gotzmmt8GNjojQBqE5RRRQPj1N1EhSNXDVKWUUjX3BtshI0Y922jVvI8c0/n6oJ5/rswOBvTZa4hdV9+/gkIANGvD32dM8qdCBxWUR8JH5VYx03Bhz5CY+hutb9bYlWQKytUZVdQ6yMjH6SFv+FJtTO4qGsEHjzTK/3Oj2BP+FXeKeKb6nzd0vcD4s0tIfyo3ZeE7Vrp+GGoimMx5nCVHemKrUoiNlZK1cV3QFMEjVIszMACpJmiRK3tHUpwXnAbyCX7avYujbgavIpa5tdr+ujPRQ3E2QU/fRzue8V6jy6JaXsk9ekSdlcyuNuiUh8KnHjvFQmopzebXzgMfd9yUdhyf9K3rsx/qH0k7REHscp5dXEFL/fE7L5h0SpgtMjXkzoadpXdNAqnXZKedsgqJJY/ywpQVZwJoGpqPckKRXbZVe6tE+ZhJcyrbGFqlZ0qGyn0P/fRJSoHlLiUMiohj865W0Z5xFKJ4ARYX0vCRAJZlQiDZh7cELVyS7rnQcXnhzim1rjNuCMkN7n7lD3yAGVzpz0dheQyx2AgHyT8PqyQm3Q9tgo+LNJXl7j/GLe6vWhPSkArXGb1H1/EMWADNNT4QwY0zHT4WOntjkAJ8tcn01WFOINQaoXoXx93eZ8BdbqJJiPi4Lr8bo8urQgX9WbEgTNgWqcl0JCNI9eIT8OeJLsVM4H11AZZ5CU+ckQF9O7F9kZcBxDp5eQD8nSKuwnL5+nGDTnjAcEUQ6SYT+dBg1HLMvMyGE+bk2W6gsmZcnYedszCS8gwitM1FJHJmJND5ly5HGuUIAFVZDUJTTUEK8/v2EbE02ywP3MAnmpAfHV4F+UNJoqv2lYOfmnhIUjhhtXIhtCYZlYG+KlGrRMJUBTW4E/k7Tw4zaIwVPoaYU8QPWNAdQh1TEjkRasfnxbNhJ0Qj7FBDdryebxRTZ6PdQkYMVQkLmocshSapKWKtwDYEY3V2CrskMHaL1xE0SdQeFIHY3S8oGh8KFIig4uDh0kMV0yJFKcnJVr61WpraGohQlGFJ7hGyxljidk7CUSlOa0mwd8nCYndTYZfoOoMLKGyXWY7yuS30hcBw7QxXksFdOlrUBp1Ol3STDAO1a58N2KLV0uCJfyVZu3bBInDTsms8kSJwrTZ0qOgar7ohYQm4pttt5l1wdeJ/bL7jXipBienKRXzOLKrfm4eElkvpSJUzvAcvXqXMJoobr6dWYlQ74FG+c1vqLOk05ckdo1KPt0rEJecF+nym+QNy058w9xdOND3D7kay72uLM/gtO/VmGHnhg5f/DrVS6crEmVf+MNO7JZbD8W2yzVSA26Jrj0yvUv4lkZ5+evL/9y5roQMHKKTXc7cOy7MeegSUl2y9qyoPKXPyuA3iopwwyoDr9NVRZssEEDTin89qyFyoN2DPgfEaWabSh6A4opZqpQwqC2xLZJVJ1abBNsRpFRdK6KmHUoGr0dkHLz48Yikrjg4dE9vfd+DcOEgoeZHIgztY8e6JCN+X9eIDIJTs0CzbfrP1GCN+wCB78yWNTF1LwKbX5P8w2y0jBuALeSVjVoaqnN1FqlXACubGeyf3ilHQmHMLDwPc9zDfNyigtJS4pXjlaIwCxwp02HwBufBHrjnJJpXHnnfS0MEDiSXVEKUCd7Jx8/FpvCyf2PHJBbwH2HlIAALnvEtf+BYCLKJ4nNdCS/f5/OTxt9/Rk46R217YEhw071TvauZoleVr00C3KvTZfpujqyIU7S4T5NnJTm12Uecc0TS8WueKq9eXLacMZ6cFEgaxjTz9Aduh5rd9Xmp13ZZy5fkVzyvfX0gR9ghvkygpAiIkhzPxINb9+4bUj8mCsliChCQotMOlGILGuluwW/uPHi7CFxeZ2/hL60tbB7+dVLOwvbl5G1nycoQL+Ia75x6ey9iTSawvvByJC4+et7btv/FD7OuxC3L3PFLlE3xfIbG9cwUZK586ETCcpvPVo2Ht1cTJIf6K0+HXfWIS4ixbgnlCAf1RjZjnCcqlre7NedeDRrb/2EqnRAJJblZshNknMcIhg3vWLto2yVppI1h3ALtRcKNW7mv423GlPnl+7OytlILXAC3Q/CDFZ4tA2rPWxwgulON1YTvvyBB5JTDNw9u/+UqaxoA7W+8Sn2lmQnX2/ct1aBbXIh3h82y8obZkMCJAP1/v24rCKsbaACYi5+z7S32u66YBzUT7nm1FBPWWwtXeTdV49u/m/pGKQO7dVWnlhI/dTX4f2wdvmr1nbLgNKx6FgrBVbqmGinbgqfoO+L/2rJe6f3wHTfACta88PSh3JeMXfn2aAbFXujdvTM9HSxVnwGOcoLx1j8LYG1d9raLKGm3JfnkBkeluhb6JxopZOT3hkiRvHpJlG37Pa8jj4mT8sL47HUnnmsWkcUAuNgRPio7Uu25zsKyRLtTnX4YlxjtUjGaOqJu+R1VPhkc8KLHvLfQVXmud7e+aGJuenh7mEiF4cLr/46T2Zu8swzi76RiSAKSPfuuonf28mKGJuKmVJXhXxnSEF+Z2FOv1Jqm0yZCjlmfIm1KD6c3VgbtjchIDBCIB+MzKgL3cHcihZY6aaHfvUMdVvZmZOdm3l2qvu3kmfie8zM7Ucc5FaBhM0NZxAZIIdIQhXFRjvaeG99yLTFV4F3fIRpr3qTJo/MSH6DZHDh8IRFUGlEdd95gTDOnzEZh6chKeQY7XqkJSq12URq5yDBywN2FbdWU5U9WwqMApKnpn1lknBqqIdNkuZQ4P7g4KbjR3UWT32GIAWfINbTCXJmLONPaP5AmiL544nWeI8dYOkyZnJTOLFz9PLeyG6Syk9eiotA+OW00WX4g+4mPDVUS/ztTX+nbYfPOW05jHromJ/LbwA+jXzhYmpqajIziZ16cEwt987KFDuW8yX8QMcwO+ubZU+isAEouxhwdU4wDGRRaaOnvrFTBn9zo+vwAVnEZf9Q10YD049rfwgzA3N2XvKv4Yesu4ZgrbzFMcHyKO8SPzdmMpsS7WlVBeTMtXE9gpyAy7vNeK16fZuehyPEEPBHOmuOUI4AL8v7sEMjzNuv61/Tb4/g9BUE3eWaziN6+hKmGjwlVulzp5Zygt44aYSZUg5/V0dfTwfeQ2vK0HWm6LfnjK8CLzp+vKZz2RWXd3kcIFc0WqZ0GKVr40RCSwPB5YTyCfW9BoOOx/hzWTulPu8EsGexqv8Lg4ZGOc0Zn8CbgyUoCFSsHlcPj/4pilWe2kgcq5fcbN55qHTZI7Xlbc6ZU8q/eijfrmbl7Nn+QGS7Vd5Zufmwf3r22cjuzqiVwoaie5khrpmWm6xEemCtYBEUBB2qnshqkyUMKUh7GwppQAW6Nzu9DEqh/Kul7VbRgz3bs3K+XaX0KP86c+ptTkvqsseh0uadkpv1Y43E8tQo1k9ovx5XDx6qeiUUJPQp4Z3hcWIvwXIxnFEEXMM+4xgmFUew4o9AVSigPKjvcOxA4+jmBkK+sJJ3Ddxndn0+VkI2H1Ja0+7/rrb6VvlQ+dZb1bWRo4f8f74WC3PPcbBlJyOOE9kuUQ4Tp+fWlVxrLh98gjIAIgVAJBkcGaWaM3WQrJCosSjPB4r7CsDuXzHKnuseSd7hl58v63TebTwedjqFveOHryvys6ZCCut9JhMV8ku9AxfjFDmTXZYKwvZ+X5e+qJb2mAhJtvFw1CcmEpmGtJZLNMc2VpWsnO17Qp42pBnXeyUpbTfl7RuN2Kg/17QAj6TqL2+fUp+686VaCo/U8j+rZIMydfOeW9ifPSdvf1TTpI+rjD7XnnEnCfhw/I9uu+y9BayrR+6daStv6zv9TUKS4kPHwiyPN7sg3Ox8630+//6NoZ2OV9x6FXePEvKp9xwDF3PUabiGq41n68ULQE+I1+I6rNQO2vt/QTfMqgWHLH5oW+jkh19Mdv3V/tcHXDaJ9LFdY2xMg2vAOTHg3yZpb9V53G47V7LeTj2WLDAIDG0PTU+mbHNsO55WLxmEsVoqfFLX7rZNfvjZZNeInEjJZ92krAmJ25A9yC/yPMnOVdtC8EKSEF+9VoNnk9h4f4acRRcBZvcTO4yFul5NPaeAoWAhsuA/ZYsYAfxxNJICktOpJyIkCGComuuzw2P6r1e0KzpRbfy7iNtfSCvRbYQsUq5ruEiU0c8dm4+ngL6IoNuV+szGvTAP8rlmOjyvHPWXJMvDZu6VdSlZWjp3dbyj7xaytAiFxmUkDvf2ApkwDgWyn2sVvyy3lnsomRHcqBh3od6grVl0d3BsJWurJIo9maweiorlJhLCmK2+/mG+0vfClsWpmG/X1iOMMkrGSjtGF9p42TbSgP4yaqC8QVFWJuINNiYVb8/v3TNX7yk3qYkXRyeeXP8VBL9aS0ni2TD32vMRjC4So+u81L1mNowklqrc7YRmAo4si+OfaSEqykfTH9AfWpSUloHNtnj/YLe1W7S2Wgy1tgHl19Bbq9H9fdGrBSWqkiNv37A3b5IvsQDKaV8fuFeKLTYE1JP2lLuCuxSruivDIexAT3o3Nl4zC69p70X7WahtM7FVXcwz+5tfHg3zZAMpiJitHR3s7GX7zO+d3a7qVjChz7tdv/7H/nEKu7x8qSCi6jpKtT7zRxKz7MgXLwQcoaSUBQoI2Tunf1ZQIV0kHQ/7vVBO7oVUtw8er/ZtefcIb8AJvNpbUj1Y8l+7qx798EFBsXKPQS/un2f3ww/64KiinJkfP9mkH9doTl84cvTIkWkhXjhhX1yA8jXaTkmXTJvD+a7RZM3xkWs/ocow2y0dniZXrYw3uBQf7zJTjux0ooYmqmlptsWTC2bqfRDtXxtXxslVh/esiLnC134a8Ssw5tJjzbaWpVlUk6Z/Py0jO82Ux7vMfvP3IokPD/LDwv7MxdojYe9Dbt12hoNrwM9dSeJZLzNhWvT50ebY2tMt0y3RZ/nmwqyYS4O1keQvVy9/fj+PRcidV8+Dg/hJ4ogivLiggE0OIEQL9KhbbBKoGVSvH90sRNammlyGvdUmWnhsXGs+fySY+O6PFvw/O98xT6y/SdnApx0f2YUf2MfUT6v10ztS68/skx2lIBuSsBjBMv2KFIhsyg3exDIU3b2NJ1vo+uLZNnUbbm0ZY80AfrO2tNSYG0n3Bo/lYp2wcL+to42ss05WQYXo32T/6NmfT9smTqH9R3ahdvryNcNZ2bXnRQtT/jvbe1eO93pbkDJjj94pAGnzX9Ph134vmj8o3NE88MXRbh+L9gKXPz2LcNlL1wjadwqrTaF67Fb0an/fanRBcX3xkbdvmWFJXyq4fC6FSFpZ3tjXsaS+5Mgb7g1WLFzfoQmYkqIWRxNVhHGUm9CyRFXCu9PhWTQS3+83rb3vspz1V9qe/16fNqlSf13IMmo1Aj/5PshwzFbfGdz+gq5L3rQ4FpmD1FcFG0e5T9KKVcXeic4DRkMmi0fevkk2dn0HdowlHMfUPfCTBj/1938abGAN5isav6o7QXPbkmOAE6eN/WYV90bqNNrWgFuYisCqfeSPTjjdJy85UILMIxWZPv9XORu489I/2YwGpL+tq/VNRIRfSurg7EaXFURSJCCU8+UYpL/2qJaIV6ybfEpUJTKpaSmnqCW5QTj298jejquS/qqShZQNF25eSuCCI/sfrmnVN99UmXINOBAMU1KrcBuGAoHhBg/38ngNWtATORGhhXnVPOUoNNHXiPbq8f6Buw9esbz/+OoGvt9rIOHLUsGDNB47DNKWjFcZasBI1JmvQLZtxWxFvWKins+0aR55NQLeoatfEV9B0rAkKmOT+jdTcoB6bnq2jx+EVmfiozKuPevuz6+pe7hLraujb6beIYuy+QZo5HrXsC4pmhgMygCtEcAsrJ4cPj365+fToye3fQGYhWHA7OoqfHN4r9Lt6KajHvcXXpxzBPsDfgl7ADB+iRRo/rlKT9NLX78uQ/cPS5oRLRKAE7XXSg4AILeyXLZkhvMI2gZiS8x9qA+yYAp8uDQrwFcu6aTYIvfU4zEKB2u6M/j7jU8yDh7MePKfAQeCDIBZkeQBgMbAO8nv6s/Bjx7lHIGj4XpowdFLTWV1Kmmuy3DK1l3nOhR5nicN2frZ9FSBtwP5MtmhQQOgkG14MuVVdFC8W1OoQIcSKIPSDQA96xfCxYud1RHJmaROlxHHjnenpiNDKVtC09zJl8jssCxyByIsTTnYcSkPZoMdpMyI5OpOMI3+pej0aeOyvsPTp4u2LC1tESJF+uWMxCAVW3Qh7GIYW+RDDBjgTJjXYVnk3Hr+E8m9BXZtczpCQWtAVE7tAQ8pr1faKN41wGpU6pMLrwWENVbE9XD9E0tTpB5+VTkZo3xZcOpvkHwgxedRdubP73Z++atzxYmiQ3GOQYHuB/fH2I5a2KRvcqZzg8RsUYhTMCOTsutpwa7jv/eeOHFWKrS354qDIOhAhacwmM1C3Xix+Dp1qffVNZLDmL3nxaKlmH3H3twrChN7C8JdGCTt07eZEwlSpxF7ukc/pVYwcuDbY+eCwDB6Sn/JvYuTZE7QNudH8GV+YvG5DcuQ4dBDJEoprWC3qjl2LrflalnwLxxJRLJGuyblMoN+y4bhooypUVfvTv/Zp6jxe4ct4oQkZpKzJLU9lEL88wj1DqpBhg4XdhQqSoME5pY5cpsz410/5HDcM4vadSsfmet4vkDMdamWxiuDypz+to0tLCnIlDn0BJBu3fy6UXv8hG6xk2UIfUfTPePAuAKhQBcQjoFuI+KNz5rgGoHDDV/bxKCZqgbifAcWeX/rgFxzsfU73YXSL+ZcF2bNxmAzp3rdhVO7s7qLZ5VHTxd+vItWcf7xMcjF9psEDiQ1UJ5veMiJ6yA961JS05NJd8kdFWHWqbjOhhZ3NyUz5oOBQJNh620Jmw1czAkADD2SMSApbwVge6kYARY6W1JiT69oy5nHx6s/fDf2N0kb605izLf2R6eqwuGS96cEy2NUU64q11LRQVCPXX2RImNZSt+soZjXUg9zgvdyPuZDksl+ET0UIct/s7jMShwtE6dvrQD9OxkgVsyObV36dyP3F7VNqU8d9AL1CGUvuIqJfzb0CbhcPH3Q8NJtemPuDGshgzDdFcYF6UINxD+RjCaIAH/Pq+bNW/l5AZ8fJ6oFL1be6v///78xo+sJAC1IUKfPA3MvdsrPW2YlkQ37E1UNLwhjCPlatQqNz4PH3zot9QbZDRv8W7s0LeRhe9r3q3wgm8HABPAAKTUhxrGdzALc6sHORcGFBk7+hjMyIgNuY0F4WS6uZqT3CwSesaL1mCKTaHC7Y3m0yyp/dYyKxCJLxDFrL6Vr5vopmCJqoYOPKmxE7ry1TGXXHhmts1Zdmyqn0Pej1wSrdMzVn+nZEB95J2PG9frfy3/VwTKNGR7nfhMxk0VUjy8joVZUgcpQDarvpqZ1nZUttDBMi2UVgphaj1kuVWrlMz1WmLe4pyihFSGWjkGSxBCuiP9aomNTKRUkPxOFTAAEiON+ABcB4xDUTkZIYwLOUHQx3olTS4TImrMjYEntSBpy7Sg2LjA0C/1rx9BrtlEN2BbR/iChDQAMkOwIhjztSDgJdpQIRQyt6Ikdw6ppfZY0GDYPgYoUq1EqT45c5ShsZbJD4YbFDQcs6hN/pt2QsfoFEAoVxcluqUaBDEXywRKE16E+1uLxECpBzMRAKFZSsZzD6og5b6ARL1Ha7RZQHXVHc5Lrozi5xnHJoFnh2ELuWIB+0MWuLRB0hsM4gi/iF8kj+HvvAIHVEDEsuYLnogbEeiRX12hUAHSpA+AP+qgeACqy+ID/fmVxq6BT/+IMislic7g017yzZpp1kbqjrtw8vHz89BEZMGTEmAlTZsxZILFkhYyCioaOgcmaDdvGPNlz6JAPJ85N+DfegQYBV27csdtBcfF48OTFmw9ffvj1S/0blg2NjE1MzcwtLK2sbWzt7B0cQSdnF1c3dw9PL28fXz8IZjBZbA6Xx1/V8QZUiUKMJItuIoeF40RIRPBX8h154wD0KKY8MBxgQC4OC3OlypKaIZC51UdCijIq5rYBkn36tlJXRD9Pmq2JXfKhKpUiPR/waoJ+4TMBzyiiYcCMm8oLmdLKw7gqPORYCCJekVdyMpf6VZAG7NaNH4duuFWWeuBU0q6doCOPPBmB3tKLaDvlBHJCIcUKqxScEXzgtMLPACRBDfEMb64iUPhWLvjAShSbYi5KcmXagRwII5kFOjlqKDWjhnrzUJ8BIaICPoOZ+M96wnPpcB3niWJo88wScqifdrhNA5VzEpvcGku+4KgQ41uqePtir7d57EOtwNIoWCmeyguXKeEi0CmXVoRRtbg6m7xMCfEM5T7UNYdc8RFVc1NqfXMNM5VYxnosP8WoVSppqsXqmXGgQqrdECLqxee8U09VYjxbPGRaDF5MZuFoCo85VGTEHDkZ0IoRh5zMzm8OAA==";

    let styles = [["normal", "bold"], ["italic", "bold"], ["italic", "normal"], ["normal", "normal"]];
    // let sheet = document.styleSheets[0];

    for (let sty of styles) {
      sheet.insertRule(`@font-face{font-family:'DJS_symbol';src:url('data:font/woff2;charset=utf-8;base64,${symbolFont}') format('woff2');font-style:${sty[0]};font-weight:${sty[1]};}`);
    }

  }

})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  
  let fontTokens;
  let name;
  let fontStyleMap = { "bold":"Bold", "italic":"Italic", "italics":"Italic", "bold+italic":"Italic Bold" };

  let general_serif = "DJS_serif,Times,'Times New Roman','Liberation Serif','Nimbus Roman No9 L Regular',serif";

  descartesJS.serif_font     = "descartesJS_serif,DJS_symbol," + general_serif;
  descartesJS.sansserif_font = "descartesJS_sansserif,DJS_symbol,DJS_sansserif,Helvetica,Arial,'Liberation Sans','Nimbus Sans L',sans-serif";
  descartesJS.monospace_font = "descartesJS_monospace,DJS_symbol,DJS_monospace,'Courier New',Courier,'Liberation Mono','Nimbus Mono L',monospace";
  descartesJS.math_font      = "descartesJS_math,DJS_symbol,DJS_math," + general_serif;

  /**
   * Converts a Descartes font string, to a canvas font string
   * @param {String} fontStr the Descartes font string
   * @return {String} the canvas font string
   */
  descartesJS.convertFont = function(fontStr) {
    if (fontStr == "") {
      return fontStr;
    }

    fontTokens = fontStr.split(",");

    // font style + " " + font size + "px " + font name
    return descartesJS.getFontStyle(fontTokens[1]) + " " + fontTokens[2] + "px " + descartesJS.getFontName( (fontTokens[0].split(" "))[0] );
  }

  /**
   * 
   */
  descartesJS.getFontName = function(fontName) {
    fontName = fontName.toLowerCase();
    
    // monospace font
    name = descartesJS.monospace_font;
    
    // sans serif font
    if ((/sansserif|arial|helvetica/).test(fontName)) {
      name = descartesJS.sansserif_font;
    }
    // serif font
    else if ((/serif|times/).test(fontName)) {
      name = descartesJS.serif_font;
    }
    
    return name;
  }

  /**
   * 
   */
  descartesJS.getFontStyle = function(fontStyle) {
    return fontStyleMap[fontStyle.toLowerCase()] || "";
  }

  /**
   * Get the width in pixels of a text 
   * @param {String} text the text to measured
   * @param {String} font the font of the text
   * @return {Number} return the width of the text in pixels
   */
  descartesJS.getTextWidth = function(text, font) {
    if (text == "") {
      return 0;
    }
    if (descartesJS.ctx.font != font) {
      descartesJS.ctx.font = font;
    }
    return Math.round(descartesJS.ctx.measureText(text).width*100)/100;
  }


  /**
   * Get the font size give the height of an element
   * @param {Number} height the height of an element
   * @return {Number} return the best font size of the text that fits in the element
   */
  descartesJS.getFieldFontSize = function(height) {
    height = Math.min(50, height);

    // 1/2 - 1/16 = 7/16 = 0.4375
    if (height >= 24) {
      return Math.floor(2 + height*0.4375);
    } 
    else if (height >= 20) {
      return 12;
    } 
    else if (height >= 17) {
      return 11;
    } 
    else if (height >= 15) {
      return 10;
    }
    
    return 9;
  }

})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  const RAD_TO_DEG = 180 / Math.PI;
  const DEG_TO_RAD = Math.PI / 180;

  descartesJS.rangeOK = descartesJS.cssScale = 1;

  /**
   * Converts radians to degrees
   */
  descartesJS.radToDeg = (radian) => radian * RAD_TO_DEG;

  /**
   * Converts degrees to radians
   */
  descartesJS.degToRad = (degree) => degree * DEG_TO_RAD;

  /**
   * Get some feature needed for the properly interpretation of the Descartes lesson
   */
  descartesJS.getFeatures = function() {
    // detects if the browser supports touch events
    let system = "";
    try {
      system = navigator.appVersion.toLowerCase();
    }
    catch(e) { console.warn("navigator.appVersion is deprecated"); }

    descartesJS.hasTouchSupport = ("ontouchstart" in window) || (/android/i.test(system));
    descartesJS.isIOS = /iPad|iPhone/i.test(navigator.userAgent);

    // detects if the browser has canvas 2D support
    const canvas = descartesJS.newHTML("canvas");

    if (canvas.getContext) {
      descartesJS.hasCanvas = canvas.getContext("2d");
    }

    if (descartesJS.hasCanvas) {
      canvas.width = canvas.height = 1;

      // render context for measure text
      descartesJS.ctx = descartesJS.hasCanvas;
      descartesJS.ctx.textRendering = "geometricPrecision";

      descartesJS._ratio = window.devicePixelRatio || 1;
      var isWebKit = ((/AppleWebKit/).test(navigator.userAgent) && !(/Chrome|Chromium|Edg/).test(navigator.userAgent));
      if ((isWebKit) && (descartesJS._ratio > 1.5)) {
        descartesJS._ratio = 1.5;
      }

      descartesJS.webpSupport = canvas.toDataURL("image/webp").startsWith("data:image/webp");
    }

    setNewToFixed();
  };

  /**
   * Custom toFixed implementation optimized for DescartesJS
   */
  function setNewToFixed() {
    // if oToFixed already exists, the interpreter has already been loaded
    if (Number.prototype.oToFixed) {
      return;
    }

    // maintain the original toFixed function
    const oToFixed = Number.prototype.toFixed;
    Number.prototype.oToFixed = oToFixed;

    // create the new toFixed
    Number.prototype.toFixed = function(decimals = 0) {
      decimals = (decimals > 0) ? Math.trunc(decimals) : 0;

      let strNum = "" + this;
      let hasExp = false;

      // case: exponential notation (numbers < 1e-6 or >= 1e21)
      if (strNum.includes("e")) {
        hasExp = true;
        const exponentialSplit = strNum.split("e");
        const mantissaStr = exponentialSplit[0];
        const isNeg = mantissaStr.charCodeAt(0) === 45; // '-'
        const exponentialSign = (isNeg) ? "-" : "";
        const mantissaVal = Math.abs(parseFloat(mantissaStr));

        let exponentialNumber = oToFixed.call(mantissaVal, 11);
        const moveDotTo = Math.trunc(exponentialSplit[1]);
        let indexOfDot = exponentialNumber.indexOf(".");
        exponentialNumber = exponentialNumber.replace(".", "");

        const dotShift = indexOfDot + moveDotTo;
        if (dotShift < 0) {
          indexOfDot = (indexOfDot < 0) ? 1 : indexOfDot;
          strNum = exponentialSign + "0." + "0".repeat(Math.abs(dotShift)) + exponentialNumber;
        }
        else {
          strNum = exponentialSign + exponentialNumber + "0".repeat(moveDotTo - exponentialNumber.length + 1);
        }
      }

      const indexOfDot = strNum.indexOf(".");

      // a float number without decimal value
      if (indexOfDot === -1) {
        return (decimals > 0) ? strNum + "." + ("0").repeat(decimals) : strNum;
      }

      // a float number whit decimal value
      const diff = strNum.length - indexOfDot - 1;

      if (diff >= decimals) {
        // optimization: if there is no e, ​​we avoid parseFloat(strnum) and use +this directly.
        return (decimals <= 11)
          ? oToFixed.call((hasExp) ? parseFloat(strNum) : +this, decimals)
          : strNum.slice(0, indexOfDot + decimals + 1);
      }

      // filling in missing zeros
      return strNum + "0".repeat(decimals - diff);
    };
  }

  /**
   * Get which button is pressed
   * * @param {PointerEvent | MouseEvent | TouchEvent} evt The input event
   * @returns {"L"|"M"|"R"}
   */
  descartesJS.whichBtn = function(evt) {
    // if the event is a pointer or touch, set the button pressed to be L (left)
    if (
      (evt.pointerType && ((evt.pointerType === "touch") || (evt.pointerType === "pen"))) ||
      evt.touches
    ) {
      return "L";
    }

    // mouse events; 0: Left, 1: Middle, 2: Right
    return (evt.button === 0) ? "L" : ((evt.button === 1) ? "M" : "R");
  };

  /**
   * Get the cursor position in absolute coordinates
   * @param {Event} evt the event that has the cursor position
   * @return {Object} return the position of the mouse in absolute coordinates
   */
  descartesJS.getCursorPosition = function(evt, container) {
    const source = (evt.touches && (evt.touches.length > 0)) ? evt.touches[0] : evt;

    if (!source || (source.clientX === undefined)) {
      return null;
    }

    const boundingRect = container.getBoundingClientRect();

    return { 
      x: (source.clientX - boundingRect.left) / descartesJS.cssScale,
      y: (source.clientY - boundingRect.top)  / descartesJS.cssScale
    };
  };

  /**
   * Parser for delimiters outside of quoted strings
   */
  descartesJS.splitSeparator = function(value) {
    const valueArray = [];
    let inStr = false;
    let lastIndex = 0;
    const len = value.length;

    // Uso de charCodeAt para evitar instanciar strings de un solo carácter en bucle
    for (let i=0; i<len; i++) {
      const code = value.charCodeAt(i);

      // inside or outside of a string
      if (code === 39) {
        inStr = !inStr;
      }
      // if outside of a string then replace \\n and ; for a new line
      else if (!inStr) {
        // ";"
        if (code === 59) {
          valueArray.push(value.slice(lastIndex, i));
          lastIndex = i + 1;
        }
        // "\n"
        else if ((code === 92) && (value.charCodeAt(i + 1) === 110)) {
          valueArray.push(value.slice(lastIndex, i));
          lastIndex = i + 2;
          i++;
        }
      }
    }

    valueArray.push(value.slice(lastIndex));
    return valueArray;
  };

  /**
   *
   */
  descartesJS.preventDefault = (evt) => {
    evt.stopPropagation();
    evt.preventDefault();
    return false;
  };

  // reuse a single textarea element to avoid putting a strain on the Garbage Collector
  let entityTextArea = null;
  descartesJS.convertHTMLEntities = function(html) {
    if (!entityTextArea) {
      entityTextArea = document.createElement("textarea");
    }
    entityTextArea.innerHTML = html;
    return entityTextArea.value;
  };

  /**
   *
   */
  descartesJS.newHTML = function(tag, attributes) {
    const dom = document.createElement(tag);

    if (attributes) {
      for (const attr in attributes) {
        dom.setAttribute(attr, attributes[attr]);
      }
    }

    return dom;
  };

  // get the animation frame functions
  window.requestAnimationFrame = window.requestAnimationFrame || window.mozRequestAnimationFrame || window.webkitRequestAnimationFrame || window.msRequestAnimationFrame;
  window.cancelAnimationFrame = window.cancelAnimationFrame || window.mozCancelAnimationFrame;

  /**
   *
   */
  descartesJS.setInterval = function(fun, delay) {
    if (!window.requestAnimationFrame) {
      return setInterval(fun, delay);
    }

    let start = Date.now();
    const handle = {};

    function loop() {
      if ((Date.now() - start) >= delay) {
        fun();
        start = Date.now();
      }
      handle.value = requestAnimationFrame(loop);
    }

    handle.value = requestAnimationFrame(loop);
    return handle;
  };

  /**
   *
   */
  descartesJS.clearInterval = function(handle) {
    if (handle) {
      (window.cancelAnimationFrame) ? cancelAnimationFrame(handle.value) : clearInterval(handle);
    }
  };

  /**
   *
   */
  descartesJS.setTimeout = function(fun, delay) {
    if (!window.requestAnimationFrame) {
      return setTimeout(fun, delay);
    }

    const start = Date.now();
    const handle = {};

    function loop() {
      if ((Date.now() - start) >= delay) {
        fun();
      }
      else {
        handle.value = requestAnimationFrame(loop);
      }
    }

    handle.value = requestAnimationFrame(loop);
    return handle;
  };

  /**
   *
   */
  descartesJS.clearTimeout = function(handle) {
    if (handle) {
      (window.cancelAnimationFrame) ? cancelAnimationFrame(handle.value) : clearTimeout(handle);
    }
  };

  /**
   *
   */
  descartesJS.showAbout = function() {
    window.open("https://arquimedes.matem.unam.mx/Descartes5/creditos/", "créditos", "width=700,height=500,titlebar=0,toolbar=0,location=0,menubar=0,resizable=0,scrollbars=0,status=0");
  };

})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  descartesJS.cacheFiles = {};

  /**
   * Open an external file using an xml http request
   * @param {String} filename the filename of the file to open
   * @return {string|null} the content of the file if reader or null if not
   */
  descartesJS.openFile = function(filename) {
    if (descartesJS.cacheFiles[filename]) {
      return descartesJS.cacheFiles[filename];
    }

    let response = null;
    let xhr = new XMLHttpRequest();
    xhr.open("GET", filename, false);
    try {
      xhr.send(null);
      response = (xhr.status === 404) ? "" : (xhr.responseText || "");

      ////////////////////////////////////////////////////////////////////////
      // patch to read ISO-8859-1 text files
      if (response.match(String.fromCharCode(65533))) {
	      xhr.open("GET", filename, false);
	      xhr.overrideMimeType("text/plain;charset=ISO-8859-1");
	      xhr.send(null);
	      response = xhr.responseText;
      }
      ////////////////////////////////////////////////////////////////////////
    }
    catch (e) {
      // console.log("Error to load the file :", filename);
      response = null;
    }

    return response;
  }

  /**
   *
   */
  descartesJS.addExternalFileContent = function(filename, data) {
    descartesJS.cacheFiles[filename] = data;
  }

})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  const epsilon = 0.00000001;
  let tmpAnswer;
  let regExpPattern_i;
  let answerArray;
  let answerValue;

  /**
   * Build a text regular expression pattern from a Descartes answer pattern (auxiliary function)
   * @param {String} answer the Descartes answer pattern to convert
   * @return {Object} return an object representing a simple regular expression pattern
   */
  function buildTextRegularExpressionPattern(answer) {
    // fix to operator in text
    answer = answer.replace(/[+*()]/g, "\\$&");
    tmpAnswer = answer.trim();
    answer = { ignoreAccents: false, ignoreCaps: false, regExp: null };

    // check if the string is enclosed in '...' or `...´
    while (true) {
      // ignore uppercase
      if (tmpAnswer.startsWith("'") && tmpAnswer.endsWith("'")) {
        answer.ignoreCaps = true;
        tmpAnswer = tmpAnswer.slice(1, -1);
      }
      // ignore accents
      else if (tmpAnswer.startsWith("`") && tmpAnswer.endsWith("´")) {
        answer.ignoreAccents = true;
        tmpAnswer = tmpAnswer.slice(1, -1);
      }
      // exit the while
      else {
        break;
      }
    }

    if ((tmpAnswer.startsWith("\\*")) && (!tmpAnswer.endsWith("\\*"))) {
      tmpAnswer = (tmpAnswer.slice(2)) + "$";
    }
    else if ((!tmpAnswer.startsWith("\\*")) && (tmpAnswer.endsWith("\\*"))) {
      tmpAnswer = "^" + (tmpAnswer.slice(0, -2));
    }
    else if ((!tmpAnswer.startsWith("\\*")) && (!tmpAnswer.endsWith("\\*"))) {
      tmpAnswer = "^" + tmpAnswer + "$";
    }
    else if ((tmpAnswer.startsWith("\\*")) && (tmpAnswer.endsWith("\\*"))) {
      tmpAnswer = tmpAnswer.slice(2, -2);
    }

    answer.regExp = tmpAnswer.replace(/\?/g, "[\\S\\s]{1}");

    return answer;
  }

  /**
   * Build a text regular expression pattern from a Descartes answer pattern (auxiliary function)
   * @param {String} answer the Descartes answer pattern to convert
   * @return {Object} return an object representing a simple regular expression pattern
   */
  function buildNumericRegularExpressionPattern(answer="", evaluator) {
    let answer_reg = {};
    let answer_match = answer.match(/^\s*(\(|\[)(.*)(\)|\])\s*$/);

    // is an interval
    if (answer_match) {
      // join the parentheses or square brackets for the type
      answer_reg.type = answer_match[1] + answer_match[3];

      // split the expresión
      answer_match   = descartesJS.splitComa(answer_match[2]);
      answer_reg.min = evaluator.parser.parse(answer_match[0]);
      answer_reg.max = evaluator.parser.parse(answer_match[1]);
    }
    // is a number or variable
    else {
      // convert the numerical value to a close interval
      answer_reg.type = "[]";
      answer_reg.min = answer_reg.max = evaluator.parser.parse(answer);
    }

    return answer_reg;
  }

  /**
   * 
   */
  function evalNumericAnswer(regExp, value, evaluator) {
    value = parseFloat(value);
    let min_val = evaluator.eval(regExp.min);
    let max_val = evaluator.eval(regExp.max);

    let ok_min = (regExp.type[0] == "(") ? 
                 (min_val < value) :
                 ((min_val < value) || (Math.abs(min_val - value) < epsilon));

    let ok_max = (regExp.type[1] == ")") ?
                 (value < max_val) :
                 ((value < max_val) || (Math.abs(max_val - value) < epsilon));

    return ok_min && ok_max;
  }

  /**
   * Remove the accents in a string and change the ñ for n
   * @param {String} value the string to remove the accents
   * @return {String} return ths string with the accents remove
   */
  function removeAccents(str="") {
    return str.toString().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  /**
   * Build a regular expression pattern from a Descartes answer pattern
   * @param {String} answer the Descartes answer pattern to convert
   * @return {Object} return an object representing a regular expression pattern
   */
  descartesJS.answerRegEx = function(answer="", evaluator, isTextual) {
    if (isTextual) {
      // remove parentheses in a text expression
      if (answer.startsWith("(") && answer.endsWith(")")) {
        answer = answer.slice(1, -1);
      }
    }

    // get an array with the multiple answer patterns
    answer = answer.replace(/&squot;|&amp;/g, (m) => {
      return (m === '&squot;') ? "'" : "&";
    }).split("|");

    for (let i=0, l=answer.length; i<l; i++) {
      // get an array of elements joined with &
      regExpPattern_i = answer[i].split("&");
      answerArray = [];

      for (let tmpAnswer of regExpPattern_i) {
        // text pattern
        if (isTextual) {
          answerArray.push( buildTextRegularExpressionPattern(tmpAnswer) );
        }
        // numeric pattern
        else {
          answerArray.push( buildNumericRegularExpressionPattern(tmpAnswer, evaluator) );
        }
      }

      answer[i] = answerArray;
    }

    return answer;
  }

  /**
   * Decide whether the answer meets the Descartes answer pattern strictly
   * @param {String} regExpPattern the Descartes answer pattern
   * @param {String} resp the answer to check
   * @param {object} evaluator the descartes evaluator of the scene
   * @return {Number} return 1 if the answer meets the Descartes answer pattern and 0 if not
   */
  descartesJS.esCorrecto = function(regExpPattern, resp="", evaluator) {
    // convert to a string
    resp = ""+resp;

    for (let regExpPattern_i of regExpPattern) {
      answerValue = true;

      for (let regExpPattern_i_j of regExpPattern_i)  {
        tmpAnswer = regExpPattern_i_j.regExp;

        // a text pattern
        if (tmpAnswer) {
          if (regExpPattern_i_j.ignoreAccents) {
            resp = removeAccents(resp);
            tmpAnswer = removeAccents(tmpAnswer);
          }

          if (regExpPattern_i_j.ignoreCaps) {
            resp = resp.toLowerCase();
            tmpAnswer = removeAccents(tmpAnswer).toLowerCase();
          }

          // !! converts the value in a boolean
          answerValue = answerValue && !!(resp.match(tmpAnswer));
        }
        // a numeric pattern
        else {
          answerValue = answerValue && evalNumericAnswer(regExpPattern_i_j, resp, evaluator);
        }
      }

      if (answerValue) {
        return 1;
      }
    }

    return 0;
  }

})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  const data_svg = "data:image/svg+xml;base64,";
  const xmlns = "xmlns='http://www.w3.org/2000/svg'";

  /**
   *  DescartesJS loader image
   */
  descartesJS.loaderImg = new Image();
  descartesJS.loaderImg.src = data_svg + btoa(`<svg ${xmlns} width="880" height="840" viewBox="0 0 880 840"><path d="M440 80c-132.5 0-240 107.5-240 240s107.5 240 240 240 240-107.5 240-240S572.5 80 440 80zm-11.1 462.2c-122.7 0-224.4-99.5-224.4-222.2S306.2 97.8 428.9 97.8 651.1 197.3 651.1 320s-99.5 222.2-222.2 222.2zm-11.1-426.6c-112.9 0-208.9 91.5-208.9 204.4s96 204.4 208.9 204.4S622.2 432.9 622.2 320s-91.5-204.4-204.4-204.4zm-11.1 391.1c-103.1 0-193.3-83.6-193.3-186.7s90.2-186.7 193.3-186.7S593.3 216.9 593.3 320s-83.5 186.7-186.6 186.7zm-11.1-355.6c-93.3 0-177.8 75.6-177.8 168.9s84.5 168.9 177.8 168.9S564.4 413.3 564.4 320c0-93.3-75.6-168.9-168.8-168.9zm-11.2 320c-83.5 0-162.2-67.7-162.2-151.1S301 168.9 384.4 168.9 535.6 236.5 535.6 320s-67.7 151.1-151.2 151.1zm-11.1-284.4c-73.6 0-146.7 59.7-146.7 133.3s73 133.3 146.7 133.3S506.7 393.6 506.7 320 447 186.7 373.3 186.7zm-11.1 248.9c-63.8 0-131.1-51.7-131.1-115.6s67.3-115.6 131.1-115.6S477.8 256.2 477.8 320 426 435.6 362.2 435.6zm-11.1-213.4c-54 0-115.6 43.8-115.6 97.8s61.6 97.8 115.6 97.8c54 0 97.8-43.8 97.8-97.8s-43.8-97.8-97.8-97.8zM340 400c-44.2 0-100-35.8-100-80s55.8-80 100-80 80 35.8 80 80-35.8 80-80 80z" fill="#2daae4"/><path d="M115.8 600.7c32.5 0 48.8 24.8 48.8 49.7 0 24.9-16.2 49.6-48.8 49.6H80.2v-99.3zm0 85c23 0 34.6-17.6 34.6-35.2s-11.6-35.4-34.6-35.4H94.5v70.6zm118.2 0V700h-60.6v-99.3h60.5V615h-46v28h45v14.5h-45l-.05 28.2zm42.2.9c10.6 0 22.3-6 22.3-16.2 0-1-.1-2.1-.4-3.4-1.7-7.5-11.9-8.8-21.9-9.8-15.5-1.6-33.7-5-35.2-25.65-.6-6.65 1.1-13.25 5.4-18.85 6.7-8.7 18.6-13.2 30.1-13.2 15.3 0 31.2 8 33.8 26.1l-14.3.7c-2-8.9-11.6-12.8-20.3-12.6-6.7.1-14.1 2.4-18 7.5-2 2.6-2.7 5.8-2.4 9.2.7 10.2 11.9 11.5 22.6 12.5 13.6 1.7 30.5 5.3 34.4 21.2.4 2.1.7 4.5.7 6.5 0 19.2-19 30.2-36.9 30.2-15.3 0-33.9-9.1-35.8-26.8l-.1-2.7 14.5-.3.1 1.8c1 8.9 12.2 13.8 21.4 13.8zm58-71.7c8.7-8.9 20.9-14.8 34.4-14.8 22.7 0 40.6 14.2 46.3 36.6h-14.2c-5.3-14.9-17.5-22.4-32.1-22.4-9.5 0-18.2 4.1-24.4 10.7-6.2 6.5-10.2 15.3-10.2 25.6 0 9.9 4 18.7 10.2 25.3 6.2 6.6 14.9 10.6 24.4 10.6 15.1 0 27.8-8.7 32.9-23.7h14.1c-5.7 22.6-23.9 37.9-47 37.9-13.5 0-25.7-5.7-34.4-14.8-8.5-9.1-14.2-21.6-14.2-35.4 0-14 5.7-26.5 14.2-35.6zm144.6 55.8h-35.6c-3.8 9.1-8.8 21-11.9 29.3h-15.5l39.9-100.7h10.5L506 700h-15.3zm-30.3-13.4h24.7L461 622.2zm96.9-7.7c12.1 0 18-8.7 18-17.3 0-8.5-6-17.2-18-17.2h-22V700h-14.2v-99.4h36.2c21.6 0 32.4 15.9 32.4 31.7 0 14.1-8.7 27.4-25.7 30.4l31.4 37.3h-18.6l-36.2-43.6-.05-6.8zm64.9 50.8v-85.3h-30.1v-14.5h74.4v14.5h-30v85.3zm112.2-14.7V700H662v-99.3h60.5V615h-46v28h45v14.5h-45l-.05 28.2zm42.3.9c10.6 0 22.3-6 22.3-16.2 0-1-.1-2.1-.4-3.4-1.7-7.5-11.9-8.8-21.9-9.8-15.5-1.6-33.7-5-35.2-25.65-.6-6.65 1.1-13.25 5.4-18.85 6.7-8.7 18.6-13.2 30.1-13.2 15.3 0 31.2 8 33.8 26.1l-14.3.7c-2-8.9-11.6-12.8-20.3-12.6-6.7.1-14.1 2.4-18 7.5-2 2.6-2.7 5.8-2.4 9.2.7 10.2 11.9 11.5 22.6 12.5 13.6 1.7 30.5 5.3 34.4 21.2.4 2.1.7 4.5.7 6.5 0 19.2-19 30.2-36.9 30.2-15.3 0-33.9-9.1-35.8-26.8l-.1-2.7 14.5-.3.1 1.8c1 8.9 12.2 13.8 21.4 13.8z" fill="#868686"/></svg>`);

  /**
   *
   */
  descartesJS.getSvgGradient = function(rotation=0) {
    return data_svg + btoa(`<svg ${xmlns} width="100" height="100" viewBox="0 0 100 100"><defs><linearGradient id="a" x1="0%" y1="0%" x2="0%" y2="100%"><stop stop-color="#000" stop-opacity=".09566" offset="0"/><stop stop-color="#000" stop-opacity=".07558" offset=".04"/><stop stop-color="#000" stop-opacity=".05787" offset=".08"/><stop stop-color="#000" stop-opacity=".03905" offset=".13"/><stop stop-color="#000" stop-opacity=".0189" offset=".2"/><stop stop-color="#000" stop-opacity="0" offset=".36"/><stop stop-color="#000" stop-opacity=".01063" offset=".48"/><stop stop-color="#000" stop-opacity=".06643" offset=".66"/><stop stop-color="#000" stop-opacity=".1241" offset=".77"/><stop stop-color="#000" stop-opacity=".3023" offset="1"/></linearGradient></defs><rect transform="rotate(${rotation},50,50)" width="100" height="100" fill="url(#a)"/></svg>`);
  }

  /**
   *
   */
  descartesJS.getSvgCheckbox = function() {
    return data_svg + btoa(`<svg ${xmlns} width="45" height="45" viewBox="0 0 45 45"><path d="M37.095 6.284L15.473 27.905l-7.568-7.567L2.5 25.743l12.973 12.973L42.5 11.69z" fill="#1e272e"/></svg>`);
  }

  /**
   *
   */
  descartesJS.getSvgRadio = function() {
    return data_svg + btoa(`<svg ${xmlns} width="45" height="45" viewBox="0 0 45 45"><circle cx="22.5" cy="22.5" r="15" fill="#1e272e"/></svg>`);
  }

})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let regExpImage = /[\w-//]*(\.png|\.jpg|\.gif|\.svg|\.webp)/gi;
  let evaluator;
  let splitString;
  let numParentheses;
  let numSquareParentheses;
  let lastSplitIndex;
  let charAt;
  let r;
  let g;
  let b;
  let a;
  let grad;
  let img;
  let parent;

  /**
   *
   */
  class Color {
    constructor(color, evaluator) {
      this.r = this.g = this.b = 0;
      this.a = 1;

      this.evaluator = evaluator;
      this.getColor = this.getColorStr;

      // construct a simple color
      if (!color) {
        this.colorStr = "rgba(0,0,0,1)";
      }

      // linear gradient
      else if ((/^GradL/).test(color)) {
        let grad_info = descartesJS.splitComa( color.slice(6, -1) );
        this.x1 = evaluator.parser.parse(grad_info[0]);
        this.y1 = evaluator.parser.parse(grad_info[1]);
        this.x2 = evaluator.parser.parse(grad_info[2]);
        this.y2 = evaluator.parser.parse(grad_info[3]);
        this.stops = [];
        let stop;

        for (let i=4; i<grad_info.length; i++) {
          if (grad_info[i] != "") {
            stop = grad_info[i].split("|");
            this.stops.push({
              percentage: evaluator.parser.parse(stop[1]),
              color: `#${stop[2]}`
            });
          }
        }

        this.getColor = this.getLinearGradient;
      }

      // pattern
      else if ((/^Pattern/).test(color)) {
        this.img_src = color.slice(8, -1);
        if (this.img_src.match(regExpImage)) {
          this.img_src = `'${this.img_src}'`;
        }
        this.img_src = evaluator.parser.parse(this.img_src);

        this.getColor = this.getPattern;
      }

      // the color is a color name
      else if (babel[color]) {
        if (babel[color] == "net") {
          color = "rojo";
        }

        this.colorStr = color = babel[color];
        this.r = descartesJS.toHex( color.slice(1, 3) );
        this.g = descartesJS.toHex( color.slice(3, 5) );
        this.b = descartesJS.toHex( color.slice(5, 7) );
      }

      // the color is six hexadecimals digits #RRGGBB
      else if (color.length == 6) {
        this.r = descartesJS.toHex( color.slice(0, 2) );
        this.g = descartesJS.toHex( color.slice(2, 4) );
        this.b = descartesJS.toHex( color.slice(4, 6) );
        this.colorStr = `#${color}`;
      }

      // the color is eight hexadecimals digits #RRGGBBAA
      else if (color.length == 8) {
        this.r = descartesJS.toHex( color.slice(2, 4) );
        this.g = descartesJS.toHex( color.slice(4, 6) );
        this.b = descartesJS.toHex( color.slice(6, 8) );
        this.a = (1-descartesJS.toHex( color.slice(0, 2) )/255);
        this.colorStr = `rgba(${this.r},${this.g},${this.b},${this.a})`;
      }

      // the color is a Descartes expression (exprR, exprG, exprB, exprA)
      else if (color[0] == "(") {
        let tmpColor = [];
        let splitColor = descartesJS.splitComa(color.slice(1, -1));
        let hexColor;

        for (let splitColor_i of splitColor) {
          hexColor = parseInt(splitColor_i, 16);

          if ( (splitColor_i !== hexColor.toString(16)) && (splitColor_i !== `0${hexColor.toString(16)}`) ) {
            if (splitColor_i.startsWith("[") && splitColor_i.endsWith("]")) {
              splitColor_i = splitColor_i.slice(1, -1);
            }

            tmpColor.push(this.evaluator.parser.parse( splitColor_i ));
          }
          else {
            tmpColor.push(this.evaluator.parser.parse( ""+(hexColor/255) ));
          }
        }

        [this.rExpr, this.gExpr, this.bExpr, this.aExpr] = tmpColor;

        this.getColor = this.getColorExp;
      }
    }

    /**
     *
     */
    getColorStr() {
      return this.colorStr;
    }

    /**
     *
     */
    getColorExp() {
      evaluator = this.evaluator;

      this.r = Math.floor(evaluator.eval(this.rExpr) * 255);
      this.g = Math.floor(evaluator.eval(this.gExpr) * 255);
      this.b = Math.floor(evaluator.eval(this.bExpr) * 255);
      this.a = (1 - evaluator.eval(this.aExpr));

      return `rgba(${this.r},${this.g},${this.b},${this.a})`;
    }

    /**
     * 
     */
    getLinearGradient() {
      evaluator = this.evaluator;

      grad = descartesJS.ctx.createLinearGradient(
        evaluator.eval(this.x1),
        evaluator.eval(this.y1),
        evaluator.eval(this.x2),
        evaluator.eval(this.y2)
      );

      for (const stop_i of this.stops) {
        grad.addColorStop(
          Math.min( Math.max( evaluator.eval(stop_i.percentage), 0 ), 1 ),
          stop_i.color
        );
      }

      return grad;
    }

    /**
     * 
     */
     getPattern() {
      img = this.evaluator.parent.getImage(this.evaluator.eval(this.img_src));

      if (img) {
        try {
          return descartesJS.ctx.createPattern(img, "repeat");
        } catch (e) {
          return "ff00ff";          
        }
      }
      return "ff00ff";
    }

    /**
     *
     */
    borderColor() {
      return ((this.r + this.g + this.b) < 380) ? "#ffffff" : "#000000";
    }
  }

  /**
   *
   */
  descartesJS.toHex = function(color) {
    return parseInt(`0x${color}`, 16);
  }
  
  /**
   *
   */
  descartesJS.toHexStr = function(color) {
    return parseInt(color).toString(16).padStart(2, "0");
  }

  /**
   *
   */
  descartesJS.RGBAToHexColor = function(color) {
    color = color.slice(5, -1).split(",");
    r = descartesJS.toHexStr(color[0]);
    g = descartesJS.toHexStr(color[1]);
    b = descartesJS.toHexStr(color[2]);
    a = descartesJS.toHexStr(255 - (parseInt(parseFloat(color[3])*255)));
    return new Color(a+r+g+b);
  }
  
  /**
   * Split a string using a coma delimiter
   * @param {String} inputString the string to split
   * @return {Array<String>} return an array of the splitting string using a coma delimiter
   */
  descartesJS.splitComa = function(inputString) {
    splitString = [];
    numParentheses = numSquareParentheses = lastSplitIndex = 0;

    for (let i=0, l=inputString.length; i<l; i++) {
      charAt = inputString[i];

      if (charAt == "(") {
        numParentheses++;
      }
      else if (charAt == ")") {
        numParentheses--;
      }
      else if (charAt == "[") {
        numSquareParentheses++;
      }
      else if (charAt == "]") {
        numSquareParentheses--;
      }
      else if ((charAt == ",") && (numParentheses == 0) && (numSquareParentheses == 0)) {
        splitString.push( inputString.slice(lastSplitIndex, i) );
        lastSplitIndex = i+1;
      }
    }

    splitString.push(inputString.slice(lastSplitIndex));

    return splitString;
  }

  descartesJS.Color = Color;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  const margin = 5;

  /**
   *
   */
  class Keyboard {
    constructor(parent) {
      this.parent = parent;

      this.container = descartesJS.newHTML("div", {
        class : "DescartesKeyboardContainer",
      });

      this.display = this.container.appendChild(
        descartesJS.newHTML("textarea", {
          class : "DescartesKeyboardDisplay",
          spellcheck : "false",
          inputmode : "none"
        })
      );

      this.keyContainer = this.container.appendChild(
        descartesJS.newHTML("div", {
          style : "position:absolute;padding-bottom:5px",
          class : "DescartesKeysContainer"
        })
      );

      this.additionalKeys = this.container.appendChild(
        descartesJS.newHTML("div", {
          style : "position:absolute;padding:0 5px 5px 0;display:none",
          class : "DescartesKeysContainer"
        })
      );

      this.newLine = this.container.appendChild(
        descartesJS.newHTML("div", {
          style : `position:absolute;background-color:white;margin:0;font-family:${descartesJS.sansserif_font};font-size:17px;font-weight:normal;line-height:38px`, 
          class : "new_line_btn",
        })
      );
      this.newLine.textContent = "\\n";
      this.newLine.addEventListener("pointerup", () => {
        this.insert("\n");
      });

      /**
       * 
       */
      this.display.addEventListener("keydown", (evt) => {
        this.key_pressed = true;

        // esc
        if (evt.keyCode == 27) {
          this.close();
        }
        // enter
        else if (evt.keyCode == 13) {
          this.onEnter();
        }
      });

      this.key_pressed = this.delete_pressed = false;

      let idTimeout;
      let deleteTimeout;

      /**
       * 
       */
      this.keyContainer.addEventListener("pointerdown", (evt) => {
        if ( (/^(?:k_op|k_dot|k_a|k_e|k_i|k_o|k_u)$/).test(evt.target.id) ) {
          // add an event listener to prevent the delete key to get stuck
          evt.target.onpointerleave = function() {
            clearTimeout(idTimeout);
          }

          let letter = evt.target.textContent.trim().toLowerCase();
          idTimeout = setTimeout(() => {
            this.key_pressed = true;
            this.showAdditionalKeys(letter);
          },
          600);
        }
        else if (evt.target.id == "k_del") {
          // add an event listener to prevent the delete key to get stuck
          evt.target.onpointerleave = function() {
            clearTimeout(deleteTimeout);
          }

          deleteTimeout = setInterval(() => {
            this.delete_pressed = true;
            this.delete();
          },
          200);
        }
      });

      /**
       * 
       */
      this.keyContainer.addEventListener("pointerup", (evt) => {
        if ( (evt.target != this.keyContainer) && (evt.target != this.container) ) {
          descartesJS.preventDefault(evt);

          if (evt.target.id == "k_left") {
            this.display.selectionStart = this.display.selectionEnd = Math.max(0, this.display.selectionStart-1);
          }
          else if (evt.target.id == "k_right") {
            this.display.selectionStart = this.display.selectionEnd = Math.min(this.display.value.length, this.display.selectionStart+1);
          }
          else if (evt.target.id == "k_del") {
            if (!this.delete_pressed) {
              this.delete();
            }

            clearTimeout(deleteTimeout);

            this.delete_pressed = false;
          }
          else if (evt.target.id == "k_√") {
            this.insert("√(");
          }
          else if (evt.target.id == "k_space") {
            this.insert(" ");
          }
          else if (evt.target.id == "k_esc") {
            this.close();
          }
          else if (evt.target.id == "k_shift") {
            let keys   = this.keyContainer.querySelectorAll("div");
            let a_keys = this.additionalKeys.querySelectorAll("div");
            this.shift = !this.shift;

            for (const k of keys) {
              // change the letters to upper or lower case
              if (k.textContent.trim().length == 1) {
                k.textContent = k.textContent[(this.shift) ? "toUpperCase" : "toLowerCase"]();
              }
              // change point to comma or viceversa with shift
              if (k.id == "k_dot") {
                k.textContent = this.shift ? "," : ".";
              }
            }

            for (const k of a_keys) {
              k.textContent = k.textContent[(this.shift) ? "toUpperCase" : "toLowerCase"]();
            }
          }
          else if (evt.target.id == "k_num_layout") {
            this["setLayout_" + this.layout_mode.replace("alfa", "num")]();
          }
          else if (evt.target.id == "k_alfa_layout") {
            this["setLayout_" + this.layout_mode.replace("num", "alfa")]();
          }
          else if (evt.target.id == "k_clear") {
            this.display.value = "";
          }
          else if ( (/^(?:k_op|k_dot|k_a|k_e|k_i|k_o|k_u)$/).test(evt.target.id) ) {
            clearTimeout(idTimeout);

            if (!this.key_pressed) {
              this.insert(evt.target.textContent.trim());
              this.additionalKeys.style.display = "none";
            }
           
            this.key_pressed = false;
          }
          // enter
          else if (evt.target.id == "k_return") {
            this.onEnter();
          }
          else {
            this.insert(evt.target.textContent.trim());
            this.additionalKeys.style.display = "none";
          }
        }

        this.display.focus();
      });

      /**
       * 
       */
      this.keyContainer.addEventListener("mouseup", (evt) => {
        descartesJS.preventDefault(evt);
      });


      let additionalPointerDown = false;
      /**
       * 
       */
      this.additionalKeys.addEventListener("pointerdown", () => {
        additionalPointerDown = true;
      });

      /**
       * 
       */
      this.additionalKeys.addEventListener("pointerup", (evt) => {
        if (additionalPointerDown) {
          if ( (evt.target != this.keyContainer) && (evt.target != this.container) ) {
            descartesJS.preventDefault(evt);
            this.insert(evt.target.textContent.trim());
          }

          this.key_pressed = false;
          this.additionalKeys.style.display = "none";
        }

        additionalPointerDown = false;
        this.display.focus();
      });

    }

    /**
     * 
     */
    insert(text) {
      this.display.setRangeText(text, this.display.selectionStart, this.display.selectionEnd, "end");
      this.display.focus();
    }

    /**
     * 
     */
    delete() {
      if (this.display.selectionStart == this.display.selectionEnd) {
        this.display.selectionStart = Math.max(0, this.display.selectionStart-1);
      }
      this.display.setRangeText("");
    }

    /**
     * 
     */
    addKey(val, id, style) {
      return `<div ${(id) ? `id='${id}'` : ""} ${(style) ? `style='${style}'` : ""}>${val}</div>`;
    }

    /**
     * 
     */
    addKeys(keys_arr) {
      let str = "";
      for (let k of keys_arr) {
        if (typeof(k) == "object") {
          str += this.addKey(k.val, k.id, k.style);
        }
        else {
          str += this.addKey(k);
        }
      }
      return str;
    }

    /**
     * 
     */
    showAdditionalKeys(key) {
      let keys = [];
      if (key == ".") {
        keys = [",", ";", ":", "-", "_", "¿", "?", "¡", "!", "(", ")"];
      }
      else if (key == "+") {
        keys = ["-", "×", "÷", "^"];
      }
      else if (key == "a") {
        keys = ["á", "à", "ä", "â"];
      }
      else if (key == "e") {
        keys = ["é", "è", "ë", "ê"];
      }
      else if (key == "i") {
        keys = ["í", "ì", "ï", "î"];
      }
      else if (key == "o") {
        keys = ["ó", "ò", "ö", "ô"];
      }
      else if (key == "u") {
        keys = ["ú", "ù", "ü", "û"];
      }

      this.additionalKeys.innerHTML = this.addKeys(keys);

      if (this.shift) {
        this.additionalKeys.innerHTML = this.additionalKeys.innerHTML.toUpperCase();
      }

      this.additionalKeys.style.display = "flex";
      this.additionalKeys.style.left = this.keyContainer.style.left;
      this.additionalKeys.style.top = (parseFloat(this.keyContainer.style.top)-50) + "px";
    }

    /**
     * 
     */
    setLayout_14x1() {
      let keys = [
        1, 
        2, 
        3, 
        4, 
        5, 
        6, 
        7, 
        8, 
        9, 
        0, 
        {val:this.parent.decimal_symbol},
        "-",
        {val:"⌫", id:"k_del"},
        {val:"↵", id:"k_return"}
      ];

      this.keyContainer.innerHTML = this.addKeys(keys);
      this.keyContainer.style.width = (margin + 14*(40+5))+"px";
    }

    /**
     * 
     */
    setLayout_7x2() {
      let keys = [
        1, 
        2, 
        3, 
        4, 
        5, 
        {val:this.parent.decimal_symbol},
        {val:"⌫", id:"k_del"},

        6, 
        7, 
        8, 
        9, 
        0, 
        "-",
        {val:"↵", id:"k_return"}
      ];
      
      this.keyContainer.innerHTML = this.addKeys(keys);
      this.keyContainer.style.width = (margin + 7*(40+5))+"px";
    }

    /**
     * 
     */
    setLayout_10x2() {
      let keys = [
        "(",
        1, 
        2, 
        3, 
        4, 
        5, 
        "²",
        "/",
        "×",
        {val:"⌫", id:"k_del"},

        ")",
        6, 
        7, 
        8, 
        9, 
        0,
        {val:this.parent.decimal_symbol},
        "-",
        "+",
        {val:"↵", id:"k_return"}
      ];

      this.keyContainer.innerHTML = this.addKeys(keys);
      this.keyContainer.style.width = (margin + 10*(40+5))+"px";
    }

    /**
     * 
     */
    setLayout_4x4() {
      let keys = [
        7,
        8,
        9,
        {val:"⌫", id:"k_del"},

        4,
        5,
        6,
        "+",

        1,
        2,
        3,
        "-",

        {val:0, style:`width:${40*2+5}px;`},
        {val:this.parent.decimal_symbol},
        {val:"↵", id:"k_return"}
      ];

      this.keyContainer.innerHTML = this.addKeys(keys);
      this.keyContainer.style.width = (margin + 4*(40+5))+"px";
    }

    /**
     * 
     */
    setLayout_5x4() {
      let keys = [
        7,
        8,
        9,
        "²",
        {val:"⌫", id:"k_del"},
        
        4,
        5,
        6,
        "/",
        "×",

        1,
        2,
        3,
        "−",
        "+",
        
        {val:0, style:`width:${40*2+5}px;`},
        ".",
        {val:"↵", id:"k_return", style:"margin-left:50px;"}
      ];

      this.keyContainer.innerHTML = this.addKeys(keys);
      this.keyContainer.style.width = (margin + 5*(40+5))+"px";
    }

    /**
     * 
     */
    setLayout_11x3() {
      let keys = [
        "q",
        "w",
        {val:"e", id:"k_e"},
        "r",
        "t",
        "y",
        {val:"u", id:"k_u"},
        {val:"i", id:"k_i"},
        {val:"o", id:"k_o"},
        "p",
        {val:"⌫", id:"k_del"},

        {val:"a", id:"k_a"},
        "s",
        "d",
        "f",
        "g",
        "h",
        "j",
        "k",
        "l",
        "ñ",
        {val:".", id:"k_dot"},
        
        {val:"⇅", id:"k_shift"},
        "z",
        "x",
        "c",
        "v",
        "b",
        "n",
        "m",
        {val:"",  id:"k_space", style:`width:${40*2+5}px;`},
        {val:"↵", id:"k_return"}
      ];

      this.keyContainer.innerHTML = this.addKeys(keys);
      this.keyContainer.style.width = (margin + 11*(40+5))+"px";
      this.shift = false;
    }

    /**
     * 
     */
     setLayout_11x4() {
      let keys = [
        1, 
        2, 
        3, 
        4, 
        5, 
        6, 
        7, 
        8, 
        9, 
        0,
        {val:"⌫", id:"k_del"},

        "q",
        "w",
        {val:"e", id:"k_e"},
        "r",
        "t",
        "y",
        {val:"u", id:"k_u"},
        {val:"i", id:"k_i"},
        {val:"o", id:"k_o"},
        "p",
        {val:"+", id:"k_op"},

        {val:"a", id:"k_a"},
        "s",
        "d",
        "f",
        "g",
        "h",
        "j",
        "k",
        "l",
        "ñ",
        {val:".", id:"k_dot"},
        
        {val:"⇅", id:"k_shift"},
        "z",
        "x",
        "c",
        "v",
        "b",
        "n",
        "m",
        {val:"",  id:"k_space", style:`width:${40*2+5}px;`},
        {val:"↵", id:"k_return"}
      ];

      this.keyContainer.innerHTML = this.addKeys(keys);
      this.keyContainer.style.width = (margin + 11*(40+5))+"px";
    }

    /**
     * 
     */
     setLayout_10x4_alfa() {
      let keys = [
        "q",
        "w",
        {val:"e", id:"k_e"},
        "r",
        "t",
        "y",
        {val:"u", id:"k_u"},
        {val:"i", id:"k_i"},
        {val:"o", id:"k_o"},
        "p",

        {val:"a", id:"k_a"},
        "s",
        "d",
        "f",
        "g",
        "h",
        "j",
        "k",
        "l",
        "ñ",

        {val:"⇅", id:"k_shift", style:`width:${40*1.5+5*0.5}px;`},
        "z",
        "x",
        "c",
        "v",
        "b",
        "n",
        "m",
        {val:"⌫", id:"k_del", style:`width:${40*1.5+5*0.5}px;`},

        {val:"123", id:"k_num_layout", style:`width:${40*2+5}px;`},
        {val:"",  id:"k_space", style:`width:${40*5+5*4}px;transform:none !important;`},
        {val:"/", id:"k_slash"},
        {val:".", id:"k_dot"},
        {val:"↵", id:"k_return"}
      ];

      this.keyContainer.innerHTML = this.addKeys(keys);
      this.keyContainer.style.width = (margin + 10*(40+5))+"px";
    }

    /**
     * 
     */
     setLayout_10x4_num() {
      let keys = [
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
        "0",

        "@",
        '"',
        "$",
        "_",
        "-",
        "+",
        "(",
        ")",
        "/",
        "*",

        "&",
        "|",
        "º",
        ":",
        ";",
        "¡",
        "!",
        "¿",
        "?",
        {val:"⌫", id:"k_del"},

        {val:"ABC", id:"k_alfa_layout", style:`width:${40*2+5}px;`},
        {val:"",  id:"k_space", style:`width:${40*5+5*4}px;transform:none !important;`},
        {val:",", id:"k_slash"},
        {val:".", id:"k_dot"},
        {val:"↵", id:"k_return"}
      ];

      this.keyContainer.innerHTML = this.addKeys(keys);
      this.keyContainer.style.width = (margin + 10*(40+5))+"px";
    }

    /**
     * 
     */
    showCustomKB(c_kb) {
      let divs = c_kb.querySelectorAll("div");
      let num_keys = parseInt( c_kb.getAttribute("cols") || divs.length );
      let keys = [];
      let k;
      let id;
      let size;

      for (let divs_i of divs) {
        k = {
          val: divs_i.textContent
        };
        id = divs_i.getAttribute("id");
        if (id) { 
          k.id = id;
        }

        size = divs_i.getAttribute("size");
        if (size) {
          k.style = `width:${40*parseInt(size) + 5*(parseInt(size)-1) }px;transform:none !important`;
        }
        keys.push(k);
      }

      this.keyContainer.innerHTML = this.addKeys(keys);
      this.keyContainer.style.width = (margin + num_keys*(40+5))+"px";
    }

    /**
     * 
     */
    setLayout(which) {
      this.layout_mode = which;

      let c_kb = document.getElementById("kb_" + which);
      if (c_kb) {
        this.showCustomKB(c_kb);
        return;
      }

      let layout = this["setLayout_" + which];

      if (typeof(layout) == "function") {
        layout.call(this);
      }
      else {
        this.setLayout_14x1();
      }
    }

    /**
     * 
     */
    show(ctr, layoutType, kb_x, kb_y, var_id, textfield, onlyText) {
      this.ctr = ctr;
      this.var_id = var_id;
      this.onlyText = onlyText;

      if (!this.container.parentNode) {
        this.parent.container.appendChild(this.container);
      }
      this.container.style.display = "block";

      this.setDisplay(textfield);

      this.setLayout(layoutType);

      this.keyContainer.style.left = kb_x + "px";
      this.keyContainer.style.top  = kb_y + "px";

      // hide the additional keys
      this.additionalKeys.style.display = "none";
    }

    /**
     * 
     */
    close() {
      this.container.style.display = "none";
      this.parent.deactivateControls();
      this.parent.update();
    }

    /**
     * 
     */
    setDisplay(textfield) {
      let {x, y, w, h, fs} = textfield;

      if (textfield.type != "custom") {
        let containerRect = this.container.getBoundingClientRect();
        let textfieldRect = textfield.getBoundingClientRect();

        x = (textfieldRect.left - containerRect.left)/descartesJS.cssScale;
        y = (textfieldRect.top - containerRect.top)/descartesJS.cssScale;
        w = textfieldRect.width/descartesJS.cssScale;
        h = textfieldRect.height/descartesJS.cssScale;
        fs = textfield.style.fontSize;
      }

      if (textfield.tagName.toLowerCase() == "textarea") {
        this.display.setAttribute("style", `left:${x}px;top:${y}px;width:${w}px;height:${h}px;font-size:${fs};line-height:${1.2}em;font:${textfield.style.font};padding:5px`);
        this.newLine.style.left = (x+w-42) + "px";
        this.newLine.style.top  = (y+h-42) + "px";
        this.newLine.style.display = "block";
      }
      else {
        this.display.setAttribute("style", `left:${x}px;top:${y}px;width:${w}px;height:${h}px;font-size:${fs};line-height:${h}px;white-space:nowrap`);
        this.newLine.style.display = "none";
      }

      this.display.value = textfield.value || "";
      this.display.focus();
      this.display.selectionStart = this.display.selectionEnd = this.display.value.length;
    }

    /**
     * 
     */
    onEnter() {
      let result = this.display.value;

      if (!this.onlyText) {
        let parse = this.parent.evaluator.parser.parse(result.replace(/√/g, "sqrt"));

        try {
          if (parse) {
            result = this.parent.evaluator.eval(parse);
          }
        } catch(e) {
          result = 0;
        }
      }

      if (this.ctr) {
        this.ctr.changeValue(result, true);
      }
      else {
        this.var_id = (""+this.var_id).trim();
        let indexCor = this.var_id.indexOf("[");

        // variable id
        if (indexCor == -1) {
          this.parent.evaluator.setVariable(this.var_id, result);
        }
        // vector or matrix id
        else {
          let indexComa = this.var_id.indexOf(",");
          let id = this.var_id.slice(0, indexCor);

          // vector id
          if (indexComa == -1) {
            this.parent.evaluator.setVector(
              id, 
              parseInt(this.var_id.slice(indexCor+1)), 
              result
            );
          }
          // matrix id
          else {
            this.parent.evaluator.setMatrix(
              id, 
              parseInt(this.var_id.slice(indexCor+1)), 
              parseInt(this.var_id.slice(indexComa+1)),
              result
            );
          }
        }
      }
      
      this.close();
    }
  }

  descartesJS.Keyboard = Keyboard;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  /**
   * Add CSS rules for the lesson
   */

  ////////////////////////////////////////////////////////////////////
  // add metadata for mobile devices
  ////////////////////////////////////////////////////////////////////
  let head = document.head;

  //
  let meta = descartesJS.newHTML("meta", {
    name    : "viewport",
    content : "width=device-width,initial-scale=1.0,user-scalable=yes",
  });
  // add the metadata to the head of the document
  if (!head.querySelector("meta[name=viewport]")) {
    head.appendChild(meta);
  }

  // add the metadata to the head of the document
  head.appendChild(
    descartesJS.newHTML("meta", {
      name    : "mobile-web-app-capable",
      content : "yes",
    })
  );

  // add the metadata to the head of the document
  head.appendChild(
    descartesJS.newHTML("meta", {
      name    : "apple-mobile-web-app-capable",
      content : "yes",
    })
  );

  // add the metadata to the head of the document
  head.appendChild(
    descartesJS.newHTML("meta", {
      name    : "apple-mobile-web-app-status-bar-style",
      content : "black",
    })
  );
  ////////////////////////////////////////////////////////////////////

  // try to get the style
  let cssNode = document.getElementById("StyleDescartesApps2");

  // if the style exists, then the lesson was saved before, then remove the style
  if (cssNode) {
    cssNode.remove();
  }

  cssNode = descartesJS.newHTML("style", {
    rel  : "stylesheet",
    type : "text/css",
    id   : "StyleDescartesApps2",
  });
  // add the style to the head of the document
  head.insertBefore(cssNode, head.firstChild);

  //////////////////////////////////////////
  // arrow heads symbols: ˂ ˃ ˄ ˅
  //////////////////////////////////////////

  /** */
  cssNode.textContent =
  "body{-webkit-font-smoothing:antialiased;touch-action:manipulation;}\n" +

  "#descartesJS_north,#descartesJS_south,#descartesJS_east,#descartesJS_west{background:#c0c0c0;position:absolute;z-index:100}\n"+

  // progress bar style
  ".PBL{position:absolute;background-color:#f2f2f2;border:none;-webkit-appearance:none;-moz-appearance:none;appearance:none;color:#2daae4;border-radius:100vw}\n" +
  ".PBL::-moz-progress-bar{background:#2daae4;border-radius:inherit}\n" +
  ".PBL::-webkit-progress-bar{background:#f2f2f2;border-radius:100vw}\n" +
  ".PBL::-webkit-progress-value{background:#2daae4;border-radius:inherit}\n" +
  ".PBL::-ms-fill{background:#2daae4;border-radius:inherit}\n" +

  // ".DescartesAppContainer *,.DescartesAppContainer *:before,.DescartesAppContainer *:after{box-sizing:border-box;transform:translate3d(0,0,0)}\n" +
  ".DescartesAppContainer *,.DescartesAppContainer *:before,.DescartesAppContainer *:after{box-sizing:border-box}\n" +
  ".DescartesAppContainer{border:none;overflow:hidden;position:relative;top:0;left:0}\n" +
  ".DescartesCatcher{position:absolute;background-color:transparent;cursor:pointer}\n" +
  ".DescartesLoader{display:none;position:absolute;top:0;left:0;width:100%;height:100%;background-color:#fff;overflow:hidden;z-index:1000}\n" +
  ".DescartesLoaderImage{position:absolute;top:0;left:0;width:100%;height:100%;background-repeat:no-repeat;background-position:center;overflow:hidden}\n" +
  ".DescartesSpace2DCanvas,.DescartesSpace3DCanvas,.blocker{position:absolute;left:0;top:0;touch-action:none}\n" +
  ".DescartesSpace2DContainer,.DescartesSpace3DContainer{position:absolute;overflow:hidden;line-height:0}\n" +
  ".DescartesSpaceIframe{position:absolute;left:0;top:0;width:inherit;height:inherit}\n" +
  ".DescartesSpaceIframeContainer{position:absolute;background-repeat:no-repeat;background-position:center}\n" +

  // style for checkbox
  ".DescartesCheckboxContainer input[type=checkbox],.DescartesCheckboxContainer input[type=radio]{display: none}\n" +
  ".DescartesCheckboxContainer input[type=checkbox]+label::after{position:absolute;left:0px;content:'';padding:0;margin:0;width:100%;height:100%;background:#fff;border:1px solid gray}\n" +
  ".DescartesCheckboxContainer input[type=checkbox]:checked+label::after{content:'';background:url("+ descartesJS.getSvgCheckbox() +") center center no-repeat;background-size:contain;background-color:#fff}\n" +
  ".DescartesCheckboxContainer input[type=radio]+label::after{position:absolute;left:0px;content:'';padding:0;margin:0;width:100%;height:100%;background:#fff;border:1px solid gray;border-radius:50%}\n" +
  ".DescartesCheckboxContainer input[type=radio]:checked+label::after{content:'';background:url("+ descartesJS.getSvgRadio() +") center center no-repeat;background-size:contain;background-color:#fff}\n" +
  ".DescartesCheckbox{position:absolute}\n" +

  ".TextfieldCover{position:absolute;overflow:hidden;background-color:transparent;cursor:pointer}\n" +
  "input[type=text]{-webkit-appearance:none}\n" +

  ".DescartesButton{position:absolute;cursor:pointer}\n" +
  ".DescartesButtonContainer,.DescartesSpinnerContainer,.DescartesCheckboxContainer,.DescartesTextFieldContainer,.DescartesMenuContainer{position:absolute;overflow:hidden}\n" +
  ".DescartesButtonContainer[grad]{background-image:url('" + descartesJS.getSvgGradient() + "');background-size:auto 100%}\n" +
  ".DescartesSpinnerContainer input,.DescartesCheckboxContainer,.DescartesTextFieldContainer input,.DescartesMenuContainer select{border-radius:0}\n" +
  ".DescartesSpinnerField,.DescartesTextFieldField,.DescartesMenuField,.DescartesScrollbarField,.DescartesSliderField{font-family:"+ descartesJS.sansserif_font +";padding:0 2px;border:solid #666 1px;position:absolute;outline:none}\n" +
  ".DescartesSpinnerField:focus,.DescartesTextFieldField:focus,.DescartesMenuField:focus,.DescartesScrollbarField:focus,.DescartesSliderField:focus{border:2px solid #3f88fb}\n" +
  "input[type=text]:disabled,.DescartesMenuSelect:disabled{background-color:#e3e3e3;cursor:not-allowed;opacity:1}\n" +
  ".DescartesSpinnerLabel,.DescartesCheckboxLabel,.DescartesMenuLabel,.DescartesScrollbarLabel,.DescartesSliderLabel,.DescartesTextFieldLabel{position:absolute;left:0;top:0;font-family:"+ descartesJS.sansserif_font +";font-weight:normal;text-align:center;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}\n" +
  ".DescartesGraphicControl{cursor:pointer;background-color:transparent;touch-action:none;border-style:none;position:absolute}\n" +
  ".DescartesTextAreaContainer{position:absolute;overflow:hidden;background:#F7F7F7;border:1px solid #666}\n" +
  ".DescartesTextArea{position:absolute;padding:5px;left:2px;top:2px;background-color:white;text-align:left;border:none;outline:none;resize:none}\n" +
  ".DescartesTextArea:focus{outline:3px solid #3f88fb}\n" +
  ".DescartesMenuSelect{position:absolute;font-family:"+ descartesJS.sansserif_font +";padding-top:0;text-align:center;text-overflow:ellipsis;white-space:nowrap;overflow:hidden;border:1px solid #7a8a99;background:#fff;padding:0 22px 0 5px;-webkit-appearance:none;-moz-appearance:none;appearance:none;outline:none;color:inherit}\n" +
  ".DescartesMenuSelect option{background-color:white}\n" +
  ".DescartesMenuSelect option:checked{font-weight:bold;background-color:rgba(0,0,100,0.1)}\n" +
  ".DescartesMenuContainer:before{font-family:'DJS_symbol';font-size:28px;content:'˅';position:absolute;right:var(--r);top:0;width:22px;height:100%;display:flex;justify-content:center;align-items:center;pointer-events:none;z-index:1;padding-bottom:6px}\n" +
  ".DescartesMenuSelect::-ms-expand{display:none}\n" + // corrects the appearance in internet explorer

  ".DescartesScrollbarContainer,.DescartesSliderContainer{touch-action:none;background:#eee;overflow:hidden;position:absolute}\n" +
  ".DescartesSliderContainer{background:transparent;overflow:visible}\n" +
  ".DescartesRange{position:absolute;margin:0;padding:0;-webkit-appearance:none;appearance:none;background:transparent;cursor:pointer}\n" +
  ".DescartesRange[dir=V]{top:50%;left:50%;transform-origin:center center;transform:translate(-50%,-50%) rotate(90deg)}\n" +

  // bar below the range
  ".DescartesRange::-webkit-slider-runnable-track{background:var(--track_color);border-radius:var(--track_size);height:var(--track_size)}\n" +
  ".DescartesRange::-moz-range-track{background:var(--track_color);border-radius:var(--track_size);height:var(--track_size)}\n" +

  ".DescartesRange::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;border-radius:50%;background-color:var(--thumb_color);width:var(--thumb_size);height:var(--thumb_size);margin-top:calc(var(--track_size) / 2 - var(--thumb_size) / 2)}\n" +
  ".DescartesRange::-moz-range-thumb{border:none;border-radius:50%;background-color:var(--thumb_color);width:var(--thumb_size);height:var(--thumb_size)}\n" +

  // make the text of the slider show over other controls
  ".DescartesSliderContainer:has(.DescartesRange:active){z-index:10000 !important}\n" +

  ".DescartesSliderContainer .range_output{background:#fff;border:1px solid #ccc;position:absolute;width:auto;height:25px;font-size:16px;font-family:"+ descartesJS.sansserif_font +";padding:5px;line-height:0.8;border-radius:4px;user-select:none;display:none}\n" +

  // only show the value when the range is active
  ".DescartesRange:active + .range_output{display:block}\n" +

  // general spinner style used when the spinner has an image
  ".DJS_Up,.DJS_Down{cursor:pointer;position:absolute;border:1px outset #f0f8ff;background-color:#f0f8ff;background-size:cover;background-repeat:no-repeat;background-position:center;font-size:0;line-height:0}\n" +

  // general spinner styles for vertical (dir=V) or horizontal (dir=H)
  // ▲ ▶ ▼ ◀
  ".DJS_Up:before,.DJS_Down:before{position:absolute;top:0;left:0;width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-family:'DJS_symbol';font-size:calc(var(--w));line-height:1;padding-top:0;pointer-events:none}\n" +

  // vertical spinner buttons layout
  ".DJS_Up[dir=V]:before,.DJS_Down[dir=V]:before{background-image:url('"+ descartesJS.getSvgGradient() +"');background-size:auto 200%}\n" +
  ".DJS_Up[dir=V]:before{background-position:top center;content:'▲';color:#24c}\n" +
  ".DJS_Down[dir=V]:before{background-position:bottom center;content:'▼';color:#d00018}\n" +

  // horizontal spinner buttons layout
  ".DJS_Up[dir=H]:before,.DJS_Down[dir=H]:before{background-size:200% auto}\n" +
  ".DJS_Up[dir=H]:before{background-image:url('"+ descartesJS.getSvgGradient(90) +"');background-position:right center;content:'▶';color:#24c}\n" +
  ".DJS_Down[dir=H]:before{background-image:url('"+ descartesJS.getSvgGradient(-90) +"');background-position:left center;content:'◀';color:#d00018}\n" +

  // spinner button pressed
  ".DJS_Up[push=true],.DJS_Down[push=true]{border:2px inset #f0f8ff;background-position:calc(50% + 1px) calc(50% + 1px)}\n" +
  ".DJS_Up[push=true]:before,.DJS_Down[push=true]:before{transform:translate(1px,1px)}\n" +

  // not active spinner
  ".DJS_Up[active=false]::after,.DJS_Down[active=false]::after{cursor:not-allowed;content:'';position:absolute;left:0;top:0;width:100%;height:100%;background:rgba(255,255,255,0.3)}\n" +

  // keyboard
  ".DescartesKeyboardContainer{position:absolute;left:0;top:0;width:100%;height:100%;background-color:rgba(0,0,0,0.1);z-index:1000}\n" +
  ".DescartesKeysContainer{display:flex;flex-direction:row;flex-wrap:wrap;background-color:#c0c0c0;border-radius:4px;border:1px solid rgba(0,0,0,0.3);box-shadow:0 0 8px 0 rgba(0,0,0,0.75);box-sizing: content-box}\n" +

  // keys
  ".DescartesKeysContainer > div, .new_line_btn{margin:5px 0 0 5px;display:inline-block;min-width:40px;min-height:40px;max-height:40px;line-height:35px;background-color:#ebeff3;font-family:"+ descartesJS.math_font +";font-size:18px;font-weight:bold;color:black;cursor:pointer;text-align:center;border-radius:4px;border:1px solid rgba(0,0,0,0.3);box-shadow:0 1px 2px 0 rgba(0,0,0,0.25);transform-origin:center;user-select:none}\n" +
  ".DescartesKeysContainer > div:hover, .new_line_btn:hover{background-color:rgba(0,0,0,0.05);transform:scale(1.1)}\n" +
  ".DescartesKeysContainer > div:active, .new_line_btn:active{transform:scale(0.95)}\n" +
  ".DescartesKeyboardDisplay{font-family:"+ descartesJS.sansserif_font +";padding:0 2px;text-align:left;background-color:white;position:absolute;overflow:hidden;resize:none;border:none;outline:solid #666 1px}\n" +
  ".DescartesKeyboardDisplay:focus{outline:2px solid #3f88fb}" +
  ".custom_keyboard{display:none}\n" +

  ".DJS_Gradient{position:absolute;display:none}\n" +

  "@media print{body{margin:0;padding:0}\n" +
  ".DescartesAppContainer{transform:none !important;left:0 !important;top:0 !important}\n" +
  "div:has(.DescartesAppContainer){overflow:unset !important;width:100% !important;height:100% !important;}}\n";

  descartesJS.addSymbolFont(cssNode.sheet);
  if (descartesJS.addFonts) {
    descartesJS.addFonts(cssNode.sheet);
  }

})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  const A1 = 1.0;
  const A2 = 1.4;
  const A3 = 0.6;
  const A4 = 2.2;

  let keyChars;
  let n;
  let originalBytes;
  let original;
  let encryptedChars;
  let encryptedBytes;
  let decryptedBytes;
  let x;
  let y;
  let numValue;
  let shift;

  let stringFromCharCode = String.fromCharCode;

  class Krypto {
    /**
     * Descartes krypto
     * @param {String} key the key of encryption
     */
    constructor(key=0) {
      this.key = ""+key;
    }

    /**
     * 
     * Generates the 256-character key based on a seed 'n'
     * @param {number} n The seed for the generation
     * @returns {string} The generated key
     */
    getKey(n) {
      keyChars = [];
      for (let i=0; i<256; i++) {
        keyChars[i] = stringFromCharCode(
          this.alfanum(
            Math.floor(
              Math.abs(7.5 * (Math.sin(A1 * i - n) + Math.sin(A2 * i + n) + Math.sin(A3 * i - n) + Math.sin(A4 * i + n)))
            )
          )
        );
      }
      return keyChars.join("");
    }
    
    /**
     * Encrypts a text string.
     * @param {string} text The text to encrypt
     * @returns {string} The cipher text
     */
    encode(text) {
      // Generate seed and key
      n = Math.floor(31 * Math.random());
      this.key = this.getKey(n);

      // Convert text to byte array (character codes)
      originalBytes = [...text].map(char => char.charCodeAt(0));
      encryptedChars = [];

      // Encrypt every byte
      for (let i=0,l=originalBytes.length; i<l; i++) {
        // The byte is mixed with randomness
        x = (originalBytes[i] + 128) * 256 + Math.round(Math.random() * 255) + Math.round(Math.random() * 255) * 256 * 256;
        y = Math.floor((x << this.getShift(i)) / 256);
        
        // It is broken down into 3 characters of 5 bits each.
        encryptedChars.push(this.alfanum(y % 32));
        encryptedChars.push(this.alfanum(Math.floor(y / 32) % 32));
        encryptedChars.push(this.alfanum(Math.floor(y / 1024) % 32));
      }

      // Add the prefix with the seed and join the characters
      return stringFromCharCode(this.alfanum(n)) + encryptedChars.map(code => stringFromCharCode(code)).join("");
    }

    /**
    * Decrypts a text string.
    * @param {string} encryptedText The encrypted text.
    * @returns {string} The decrypted text.
    */
    decode(encryptedText) {
      if (!encryptedText) {
        return "";
      }

      // Extract seed and regenerate the key
      n = this.numalfa(encryptedText.charCodeAt(0));
      this.key = this.getKey(n);

      // Convert the rest of the text to bytes
      encryptedBytes = [...encryptedText.slice(1)].map(char => char.charCodeAt(0));
      decryptedBytes = [];
      
      // Decrypt in blocks of 3 bytes
      for (let i=0,l=encryptedBytes.length/3; i<l; i++) {
        // Reconstruct the number 'y' from the 3 characters
        y = this.numalfa(encryptedBytes[3 * i]) + 
            this.numalfa(encryptedBytes[3 * i + 1]) * 32 + 
            this.numalfa(encryptedBytes[3 * i + 2]) * 1024;
        
        // Reverse the encryption process
        x = Math.floor((y * 256) >> this.getShift(i));
        original = (Math.floor(x / 256) % 256) - 128;
        
        if (original < 0) {
          original += 256;
        }
        
        decryptedBytes.push(original);
      }
      
      // Convert the decrypted bytes to text
      return stringFromCharCode(...decryptedBytes);
    }
    
    /**
     * @param Number {Array<Number>} k
     * @return Number {Array<Number>}
     */
    alfanum(k) {
      // 0-9 -> 48-57, 10-31 -> 97-118 ('a'-'v')
      return ((k < 10) ? 48 : 87) + Math.floor(k);
    }

    /**
     * @param Number {Array<Number>} b
     * @return Number {Array<Number>}
     */
    numalfa(b) {
      return b - ((b < 58) ? 48 : 87);
    }

    /**
     * @param {Number}
     * @return {Number} 
     */
    getShift(i) {
      numValue = this.numalfa(
        this.key.charCodeAt(i % this.key.length)
      );
      shift = Math.floor((numValue / 2) % 8);
      return (shift === 0) ? 4 : shift;
    }
  }

  descartesJS.Krypto = Krypto;
})(descartesJS);
/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  const treinta_y_dos_mil = 32000;
  
  let aux;
  let q;
  let p;
  let s;
  let t;
  let cost;
  let sint;

  let A11;
  let A12;
  let B1;
  let A21;
  let A22;
  let B2;
    
  let mp;
  let Mp;
  let mq;
  let Mq;
  let Det;

  class R2 {
    /**
     * Descartes R2
     * @param {Number} x the x position
     * @param {Number} y the y position
     */
    constructor(x=0, y=0) {
      this.x = x;
      this.y = y;
    }

    set(x=0, y=0) {
      this.x = x;
      this.y = y;
      return this;
    }

    copy() {
      return new R2(this.x, this.y);
    }
    
    ix() {
      return Math.round(
        Math.max(
          Math.min(this.x, treinta_y_dos_mil),
          -treinta_y_dos_mil
        )
      );
    }

    iy() {
      return Math.round(
        Math.max(
          Math.min(this.y, treinta_y_dos_mil),
          -treinta_y_dos_mil
        )
      );
    }

    equals(p) {
      return ((this.x == p.x) && (this.y == p.y)); 
    }

    norm2() {
      return this.x*this.x + this.y*this.y; 
    }

    norm() {
      return Math.sqrt( this.norm2() ); 
    }

    distance(p) {
      q = this.copy(); 
      q.sub(p); 
      return q.norm(); 
    }

    dot(p) {
      return this.x*p.x + this.y*p.y; 
    }

    det(p) {
      return this.x*p.y - this.y*p.x; 
    }

    mul(m) {
      this.x *= m;
      this.y *= m; 
    }

    div(d) {
      this.x /= d;
      this.y /= d; 
    }

    add(p) {
      this.x += p.x;
      this.y += p.y; 
    }

    sub(p) {
      this.x -= p.x;
      this.y -= p.y; 
    }

    normalize() {
      aux = this.norm(); 
      if (aux != 0) { 
        this.div(aux); 
      }
    }

    rotR90() {
      aux = this.x;
      this.x = this.y;
      this.y = -aux; 
    }

    rotL90() {
      aux = this.x;
      this.x = -this.y;
      this.y = aux;
    }

    rot(t) {
      p = this.copy();
      cost = Math.cos(t);
      sint = Math.sin(t);
      this.x = p.x*cost - p.y*sint;
      this.y = p.x*sint + p.y*cost;
    }

    rot2(g) {
      this.rot(g*Math.PI/180); 
    }

    intersection(p1, p2, q1, q2) {
      A11 = p2.x - p1.x;
      A12 = q1.x - q2.x;
      B1  = q1.x - p1.x;
      
      A21 = p2.y - p1.y;
      A22 = q1.y - q2.y;
      B2  = q1.y - p1.y;

      Det = A11*A22 - A12*A21;

      if (Math.abs(Det) > 0.000001) {
        s = ( B1*A22-B2*A12)/Det;
        t = (-B1*A21+B2*A11)/Det;
        
        if ((0<=s) && (s<=1) && (0<=t) && (t<=1)) {
          return new R2(p1.x+A11*s, p1.y+A21*s);
        }
        else {
          return null;
        }
      } 
      
      else if (((p2.x-q1.x)*B2) != ((p2.y-q1.y)*B1)) {
        return null;
      }

      else {
        if (p1.x != p2.x) {
          mp = Math.min(p1.x, p2.x);
          Mp = Math.max(p1.x, p2.x);
          
          if ((mp<=q1.x) && (q1.x<=Mp)) {
            return q1;
          } 
          else if ((mp<=q2.x) && (q2.x<=Mp)) {
            return q2;
          }
          return null;
        } 
        else if (q1.x != q2.x) {
          mq = Math.min(q1.x, q2.x);
          Mq = Math.max(q1.x, q2.x);
          
          if ((mq<=p1.x) && (p1.x<=Mq)) {
            return p1;
          } 
          else if ((mq<=p2.x) && (p2.x<=Mq)) {
            return p2;
          }
          return null;
        } 
        else if (p1.y != p2.y) {
          mp = Math.min(p1.y, p2.y);
          Mp = Math.max(p1.y, p2.y);
          
          if ((mp<=q1.y) && (q1.y<=Mp)) {
            return q1;
          } 
          else if ((mp<=q2.y) && (q2.y<=Mp)) {
            return q2;
          }
          return null;
        } 
        else if (q1.y != q2.y) {
          mq = Math.min(q1.y, q2.y);
          Mq = Math.max(q1.y, q2.y);
          
          if ((mq<=p1.y) && (p1.y<=Mq)) {
            return p1;
          } 
          else if ((mq<=p2.y) && (p2.y<=Mq)) {
            return p2;
          }
          return null;
        } 
        else if ((p1.x==q1.x) && (p1.y==q1.y)) {
          return p1;
        }
        else {
          return null;
        }
      }
    }
  }

  descartesJS.R2 = R2;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  const delta = 0.000001;

  let evaluator;
  let FV;
  let xa;
  let ya;
  let q;
  let newQ;
  let savex;
  let savey;

  let _unitNormal;

  class R2Newton {
    /**
     * Descartes R2Newton
     * @param {Evaluator} evaluator the Descartes evaluator
     * @param {*} constraint the constraint of the R2Newton
     */
    constructor(evaluator, constraint) {
      this.evaluator = evaluator;
      this.constraint = constraint;
      
      if ((/==|<|>|<=|>=/).test(this.constraint.value)) {
        if ((/</).test(this.constraint.value)) {
          this.sign = "<";
        }
        else if ((/>/).test(this.constraint.value)) {
          this.sign = ">";
        }
        else {
          this.sign = "="; 
        }
        
        // a constraint of the form "something = somethingElse" is converted to "something - somethingElse = 0"
        this.constraint = this.constraint.equalToMinus();
        // evaluates only the left size, because the right size is 0
        this.constraint = this.constraint.childs[0];
      }

      newQ = new descartesJS.R2(0, 0);
      q = new descartesJS.R2(0, 0);
      _unitNormal = new descartesJS.R2(0, 0);
    }
    
    /**
     * 
     */
    getUnitNormal() {
      this.normal.normalize();
      return _unitNormal.set(this.normal.x, this.normal.y);
    }
    
    /**
     * 
     */
    gradient(q0) {
      evaluator = this.evaluator;
      
      newQ.x = newQ.y = 0;

      savex = evaluator.getVariable("x");
      savey = evaluator.getVariable("y");

      evaluator.setVariable("x", q0.x);
      evaluator.setVariable("y", q0.y);

      this.f0 = evaluator.eval(this.constraint);
      
      evaluator.setVariable("x", evaluator.getVariable("x") + delta);

      FV = evaluator.eval(this.constraint);
    
      newQ.x = (FV - this.f0) / delta;
      newQ.x = (!isNaN(newQ.x)) ? newQ.x : Infinity;
      
      evaluator.setVariable("x", evaluator.getVariable("x") - delta);
      evaluator.setVariable("y", evaluator.getVariable("y") + delta);

      FV = evaluator.eval(this.constraint);

      newQ.y = (FV - this.f0) / delta;
      newQ.y = (!isNaN(newQ.y)) ? newQ.y : Infinity;

      evaluator.setVariable("x", savex);
      evaluator.setVariable("y", savey);
      
      return newQ;    
    }

    /**
     * 
     */
    findZero(q0, dist, is_graphic_control) {
      evaluator = this.evaluator;
      
      q.x = q0.x;
      q.y = q0.y;
      
      savex = evaluator.getVariable("x");
      savey = evaluator.getVariable("y");
      
      evaluator.setVariable("x", q0.x);
      evaluator.setVariable("y", q0.y);
      
      this.f0 = evaluator.eval(this.constraint);
      
      if (
        ((this.sign == "<") && (this.f0 <= 0)) ||
        ((this.sign == ">") && (this.f0 >= 0))
      ) {
        return q;
      }
      
      evaluator.setVariable("x", savex);
      evaluator.setVariable("y", savey);

      for (let i=0; i<16; i++) {
        xa = q.x;
        ya = q.y;

        this.normal = this.gradient(q);

        if (this.normal.norm2() != 0) {
          this.normal.mul(-this.f0/this.normal.norm2());
        }

        q.x = xa+this.normal.x; 
        q.y = ya+this.normal.y;
        
        if (this.normal.norm() < dist) {
          if ((this.normal.x == 0) && (this.normal.y == 0)) {
            this.normal.x = q.x - q0.x;
            this.normal.y = q.y - q0.y;
          }
          return q;
        }
      }

      return (is_graphic_control) ? q : null;
    }
  }

  descartesJS.R2Newton = R2Newton;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  class Vector2D {
    /**
     * Descartes R2 vector
     * @param {Number} x the x component of the vector
     * @param {Number} y the y component of the vector
     */
    constructor(x, y) {
      this.x = x;
      this.y = y;
    }
    
    /**
     * Get the length of a 2D vector
     * @return {Number} return the length of a 2D vector
     */
    vLength() {
      return Math.sqrt(this.x*this.x + this.y*this.y);
    }
    
    /**
     * Calculate the dot product of two vectors
     * @param {Vector2D} v the second vector for the calculation of the dot product
     * @return {Number} return the dot product
     */
    dotProduct(v) {
      return this.x*v.x + this.y*v.y;
    }
    
    /**
     * Calculate the angle between two vectors
     * @param {Vector2D} v the second vector for the calculation of the angle between two vectors
     * @return {Number} return the angle between two vectors
     */
    angleBetweenVectors(v) {
      return Math.acos(this.dotProduct(v) / (this.vLength() * v.vLength()));
    }
  }

  /**
   * Axis X vector
   * @const
   * @type {Vector2D}
   */ 
  Vector2D.AXIS_X = new Vector2D(1, 0);

  /**
   * Axis Y vector
   * @const
   * @type {Vector2D}
   */ 
  Vector2D.AXIS_Y = new Vector2D(0, 1);

  descartesJS.Vector2D = Vector2D;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  class Animation {
    /**
     * Descartes animation
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the graphic
    */
   constructor(parent, values) {
      const self = this;

      /**
       * Descartes application
       * type {DescartesApp}
       * @private
       */
      self.parent = parent;

      let evaluator = parent.evaluator;
      let parser = evaluator.parser;

      self.delay = parser.parse((values.delay) ? values.delay : "60");
      self.loop = (values.loop) ? values.loop : false;
      self.auto = (values.auto == undefined) ? true : values.auto;
      self.controls = values.controls;
      
      // parse the init, do and while expressions
      descartesJS.parseExpr(self, values, parser);

      /**
       * 
       */
      self.animExec = function() {
        for (let expr of self.doExpr) {
          evaluator.eval(expr);
        }
        self.parent.update();

        if ( (self.playing) && ((evaluator.eval(self.whileExpr) > 0) || self.loop) ) {
          self.timer = descartesJS.setTimeout(self.animExec, evaluator.eval(self.delay));
        } 
        else {
          self.stop();
          self.pause = false;
          self.parent.update();
        }
      }

      self.playing = false;

      // init the animation automatically
      if (self.auto) {
        self.play();
      }    
    }  
    
    /**
     * Play the animation
     */
    play() {
      const self = this;

      if (self.playing) {
        self.pause = true;
        self.stop();
      }
      else {
        if (!self.pause) {
          self.reinit();
        }
        self.playing = true;
        self.pause = false;
        self.timer = descartesJS.setTimeout(self.animExec, Math.max(10, self.parent.evaluator.eval(self.delay)));
      }
    }

    /**
     * Stop the animation
     */
    stop() {
      this.playing = false;
      descartesJS.clearTimeout(this.timer);
    }
    
    /**
     * Reinit the animation
     */
    reinit() {
      for (let expr of this.init) {
        this.parent.evaluator.eval(expr);
      }
    }
  }

  descartesJS.Animation = Animation;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  class Message {
    /**
     * Descartes message action
     * @param {DescartesApp} parent the Descartes application
     * @param {String} parameter the values of the action
     */
    constructor(parent, parameter = "") {
      this.parent = parent;
      this.parameter = (parameter).replace(/\\n/g, "\n").replace(/&squot;/g, "'");
    }

    /**
     * Execute the action
     */
    execute() {
      alert(this.parameter);
    }
  }

  descartesJS.Message = Message;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  class Calculate {
    /**
     * Descartes calculate action
     * @param {DescartesApp} parent the Descartes application
     * @param {String} parameter the values of the action
     */
    constructor(parent, parameter="") {
      this.parent = parent;

      // replace the semicolon with a newline, since both notations can appear in the expression
      parameter = descartesJS.splitSeparator( (parameter || "").replace(/&squot;/g, "'") );

      // add only the instructions that execute something, i.e. instructions with parsing different of null
      this.inst = parameter.map((parameter_i) => parent.evaluator.parser.parse(parameter_i, true)).filter((tmp) => tmp);
    }

    /**
     * Execute the action
     */
    execute() {
      for (let expr of this.inst) {
        this.parent.evaluator.eval(expr);
      }
    }
  }

  descartesJS.Calculate = Calculate;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  class OpenURL {
    /**
     * Descartes open URL action
     * @param {DescartesApp} parent the Descartes application
     * @param {String} parameter the values of the action
     */
    constructor(parent, parameter="") {
      this.parent = parent;
      this.param = parameter.trim();
      this.target = "_blank";
    }
    
    /**
     * Execute the action of OpenURL
     */
    execute(param_window="") {
      let theParameter = this.param;

      // the parameter has a target
      let split_parameter = (theParameter).match(/^(.*)\s*target=(.*)/);
      if (split_parameter) {
        theParameter = split_parameter[1].trim();
        this.target  = split_parameter[2].trim();
      }

      // the parameter URL is an expression
      if (theParameter.startsWith("[") && theParameter.endsWith("]")) {
        theParameter = this.parent.evaluator.eval( this.parent.evaluator.parser.parse(theParameter.slice(1, -1)) );
      }

      // if the parameter is JavaScript code
      if (theParameter.startsWith("javascript:")) {
        try {
          // slice(11) to remove the 11 characters of the "javascript:" string
          (new Function(theParameter.slice(11)))();
          return;
        }
        catch(e) {}
      }
      // if the parameter is a file name
      else {
        // if the parameter is a file name relative to the current page
        if (!(/^(http|www)/).test(theParameter)) {
          let location = (window.__dirname || window.location.href);
          theParameter = location.slice(0, location.lastIndexOf("/")+1) + theParameter;
        }
        if (theParameter.startsWith("www.")) {
          theParameter = "https://" + theParameter;
        }

        // build an action to open a new page relative to the actual page
        window.open(theParameter, this.target, param_window);
        return;
      }
    }
  }

  class OpenScene extends OpenURL {
    /**
     * Descartes open OpenScene action
     * @param {DescartesApp} parent the Descartes application
     * @param {String} parameter the values of the action
     */
    constructor(parent, parameter="") {
      super(parent, parameter);
    }

    /**
     * Execute the action of OpenScene
     */
    execute() {
      super.execute(`width=${this.parent.width},height=${this.parent.height},left=${(window.screen.width - this.parent.width)/2},top=${(window.screen.height - this.parent.height)/2},location=0,menubar=0,scrollbars=0,status=0,titlebar=0,toolbar=0`);
    }
  }

  descartesJS.OpenURL = OpenURL;
  descartesJS.OpenScene = OpenScene;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  class Config {
    /**
     * Descartes config action
     * @param {DescartesApp} parent the Descartes application
     */
    constructor(parent) {
      this.parent = parent;
    }

    /**
     * Execute the action
     */
    execute() {
      window.open("about:blank", "_blank", "width=800px,height=600px,location=no,menubar=no,scrollbars=yes").document.write("<xmp style='width:100%;height:100%;'>" + (this.parent.applet.outerHTML) + "</xmp>");
    }
  }

  descartesJS.Config = Config;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  class Init {
    /**
     * Descartes init action
     * @param {DescartesApp} parent the Descartes application
     */
    constructor(parent) {
      this.parent = parent;
    }
    
    /**
     * Execute the action
     */
    execute() {
      this.parent.init();
    }
  }

  descartesJS.Init = Init;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  class Clear {
    /**
     * Descartes clear action
     * @param {DescartesApp} parent the Descartes application
     */
    constructor(parent) {
      this.parent = parent;
    }

    /**
     * Execute the action
     */
    execute() {
      this.parent.clear();
    }
  }

  descartesJS.Clear = Clear;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  class Animate {
    /**
     * Descartes animate action
     * @param {DescartesApp} parent the Descartes application
     */
    constructor(parent) {
      this.parent = parent;
    }

    /**
     * Execute the action
     */
    execute() {
      this.parent.play();
    }
  }

  descartesJS.Animate = Animate;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  class InitAnimation {
    /**
     * Descartes init animation action
     * @param {DescartesApp} parent the Descartes application
     */
    constructor(parent) {
      this.parent = parent;
    }
    
    /**
     * Execute the action
     */
    execute() {
      this.parent.reinitAnimation();
    }
  }

  descartesJS.InitAnimation = InitAnimation;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  class PlayAudio {
    /**
     * Descartes play audio action
     * @param {DescartesApp} parent the Descartes application
     * @param {String} parameter the values of the action
     */
    constructor(parent, parameter="") {
      this.parent = parent;
    
      const match_audio = parameter.match(/[\w\.\-//]*(\.ogg|\.oga|\.mp3|\.wav)/gi);
      if (match_audio) {
        this.filename = this.parent.evaluator.parser.parse(`'${match_audio[0]}'`);
      }
      else {
        // if the parameter inits with braces [], extract the expression
        if ((/^\[.*\]$/).test(parameter)) {
          parameter = parameter.slice(1, -1);
        }
        this.filename = this.parent.evaluator.parser.parse(parameter);
      }
    }
    
    /**
     * Execute the action
     */
    execute() {
      const theAudio = this.parent.getAudio( this.parent.evaluator.eval(this.filename) );

      // if the audio is paused then play it
      if (theAudio.paused) {
        theAudio.play();
      }
      // if the audio is playing then stop it
      else {
        theAudio.pause();
        theAudio.currentTime = 0;
      }
    }
  }

  descartesJS.PlayAudio = PlayAudio;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let expressionArray;
  let parsedExpression;

  class Auxiliary {
    /**
     * Descartes auxiliary
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the auxiliary
     */
    constructor(parent, values) {
      this.parent = parent;
      this.evaluator = parent.evaluator;
      this.id = this.expresion = this.init = this.privateVars = this.doExpr = this.whileExpr = "";
      this.evaluate = "onlyOnce";

      // assign the values to replace the defaults values of the object
      Object.assign(this, values);
    }  
    
    /**
     * Set the first run of an algorithm
     */
    firstRun() { };

    /**
     * Update the auxiliary
     */
    update() { };
  }

  /**
   * Support functions for auxiliary
   */

  /**
   * Split the expression using the semicolon as separator, ignoring the empty expressions
   * @param {Parser} parser a Descartes parser object
   * @param {String} expression the expression to split
   * @return {Array<Node>} return an array of nodes corresponding to the expression split
   */
  descartesJS.splitInstructions = function(parser, expression) {
    expression = (expression) ? descartesJS.splitSeparator(expression) : [""];

    expressionArray = [];

    // add only the instructions that execute something, i.e. instructions with parsing different of null
    for (let i=0, l=expression.length; i<l; i++) {
      descartesJS.DEBUG.lineCount = i;
      parsedExpression = parser.parse(expression[i], true);

      if (parsedExpression) {
        expressionArray.push(parsedExpression);
      }
    }

    return expressionArray;
  }

  /**
   *
   */
  descartesJS.parseExpr = function(element, values, parser) {
    // parse the init expression
    descartesJS.DEBUG.pName = "inicio";
    element.init = descartesJS.splitInstructions(parser, values.init);

    // parse the local expression
    descartesJS.DEBUG.pName = "local";
    element.privateVars = descartesJS.getPrivateVariables(parser, values.local);

    // parse the do expression
    descartesJS.DEBUG.pName = "hacer";
    element.doExpr = descartesJS.splitInstructions(parser, values.doExpr);
    
    // parse the while expression
    descartesJS.DEBUG.pName = "mientras";
    element.whileExpr = parser.parse(values.whileExpr);
  }

  /**
   *
   */
  descartesJS.getPrivateVariables = function(parser, expression) {
    expressionArray = [];

    expression = (expression) ? expression.split(/;|,/) : [""];

    // add only the instructions that execute something, i.e. instructions with parsing different of null
    for (let expr_i of expression) {
      parsedExpression = parser.parse(expr_i, true);
      if (parsedExpression) {
        expressionArray.push(parsedExpression);
      }
    }    

    // add the identifier to local variables
    for (let i=0, l=expressionArray.length; i<l; i++) {
      if (expressionArray[i].type == "assign") {
        expressionArray[i] = expressionArray[i].childs[0].value;
      }
      else if (expressionArray[i].type == "identifier") {
        expressionArray[i] = expressionArray[i].value;
      }
      else {
        expressionArray[i] = "";
      }
    }

    return expressionArray;
  }

  descartesJS.Auxiliary = Auxiliary;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  class Variable extends descartesJS.Auxiliary {
    /**
     * Descartes variable
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the auxiliary
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);

      let evaluator = this.evaluator;
  
      this.expresionString = this.expresion;
      this.expresion = evaluator.parser.parse(this.expresionString);

      if (this.expresion) {
        evaluator.setVariable(this.id, this.expresion);
      }
      
      if (this.editable) {
        this.registerTextField();
        parent.editableRegionVisible = true;
      }    
    }

    /**
     * 
     */
    registerTextField() {
      const self = this;
      let evaluator = self.evaluator;

      let container = descartesJS.newHTML("div");
      let label = descartesJS.newHTML("label");

      // underscores are added at the beginning and end to determine the initial size of the label
      label.appendChild( document.createTextNode(`___${self.id}=___`) );
      
      let textField = descartesJS.newHTML("input");
      textField.value = self.expresionString;
      textField.disabled = !self.editable;

      container.appendChild(label);
      container.appendChild(textField);

      textField.onkeydown = function(evt) {
        if (evt.keyCode == 13) {
          self.expresion = parser.parse(this.value);
          evaluator.setVariable(self.id, self.expresion);
          self.parent.update();
        }
      }

      self.parent.editableRegion.textFields.push({ container:container, type:"div" });
    }
  }

  descartesJS.Variable = Variable;  
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  class Constant extends descartesJS.Auxiliary {
    /**
     * Descartes constant
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the auxiliary
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);
      this.expresion = this.evaluator.parser.parse(this.expresion);
      this.update();
    }
    
    /**
     * Update constant
     */
    update() {
      this.evaluator.setVariable(this.id, this.evaluator.eval(this.expresion));
    }
  }

  descartesJS.Constant = Constant;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let evaluator;
  let parser;
  let newFile;
  let response;

  class Vector extends descartesJS.Auxiliary {
    /**
     * Descartes vector
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the auxiliary
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);

      parser = parent.evaluator.parser;

      /**
       * number of elements of the vector
       * type {Node}
       * @private
       */
      this.size = this.size || parser.parse("3");
      
      this.expresion = this.expresion.split(";");

      this.parseFile = parser.parse(this.file);
      
      this.update();
    }
    
    /**
     * Update the vector
     */
    update() {
      let expr = this.expresion;
      let vectorElement;
      
      evaluator = this.evaluator;
      parser = evaluator.parser;

      // if the filename is a variable
      this.oldFile = this.file;
      newFile = evaluator.eval(this.parseFile);
      if (newFile) {
        this.file = newFile;
      }

      // if has an associate file then read it
      if (this.file) {
        // if the file is embedded in the page
        vectorElement = document.getElementById(this.file);

        if ((vectorElement) && (vectorElement.type == "descartes/vectorFile")) {
          response = vectorElement.text;
        }
        // read the vector data from a file
        else {
          response = descartesJS.openFile(this.file);
        }

        // if the file has content, split the content
        if (response != null) {
          response = (response.replace(/\r/g, "").split("\n")).filter((response_i) => (response_i.trim() !== ""));
        }

        // if the file has no content or could not be read
        if ( (response == null) || ((response.length == 1) && (response[0] == "")) ) {
          response = [];
          this.size = parser.parse("0");
        }
        // if the file has content and could be read
        else {
          expr = response;
          this.size = null;
        }
        
        if (this.size == null) {
          this.size = parser.parse(""+expr.length);
        }
      }

      let tmp_val;
      let tmpExp;
      let is_decimal_comma = (this.parent.decimal_symbol == ",");


      let newExpression = expr.map((expr_i, i) => {
        tmpExp = parser.parse(expr_i, true);

        // if the expression is not an assignment
        if ((tmpExp) && (tmpExp.type != "assign")) {
          tmp_val = NaN;

          if (is_decimal_comma) {
            tmp_val = parseFloat(expr_i.replace(",", "."));
          }

          // if tmp_val es NaN then expr_i is a string or a variable, if not is NaN then is a number
          tmpExp = parser.parse( `${this.id}[${i}]=${(isNaN(tmp_val)) ? expr_i : tmp_val}`, true );
        }

        return tmpExp;
      });

      let vecInit = (Array(parseInt(Math.abs(evaluator.eval(this.size))))).fill(0);
      vecInit._size_ = vecInit.length;
      evaluator.vectors[this.id] = vecInit;
      evaluator.setVariable(this.id + ".long", vecInit._size_);

      for (let newExpression_i of newExpression) {
        evaluator.eval(newExpression_i);
      }    
    }
  }

  descartesJS.Vector = Vector;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let evaluator;
  let parser;
  let rows;
  let cols;
  let mat;
  let response;

  const comma_regex = /'[^']*'|"[^"]*"|[^,']+/g;
  const semicolon_regex = /'[^']*'|"[^"]*"|[^;']+/g;

  class Matrix extends descartesJS.Auxiliary {
    /**
     * Descartes matrix
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the auxiliary
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);

      evaluator = parent.evaluator;
      parser = evaluator.parser;

      this.rows = this.rows || parser.parse("3");
      this.columns = this.columns || parser.parse("3");

      // if has an associate file then read it
      if (this.file) {
        // if the file is embedded in the page
        let matrixElement = document.getElementById(this.file);
        if ((matrixElement) && (matrixElement.type == "descartes/matrixFile")) {
          response = matrixElement.text;
        }
        // read the vector data from a file
        else {
          response = descartesJS.openFile(this.file);
        }
    
        let temp_col;
        let temp_row;
        let is_decimal_point = (parent.decimal_symbol == ".");

        // if the file has content, split the content
        if (response != null) {
          cols = 0;
          rows = null;
          response = response.replace(/\r/g, "").split("\n");
          this.expresion = [];

          for (let col of response) {
            if (col) {
              // split with commas or semicolon
              temp_col = col.trim().match(is_decimal_point ? comma_regex : semicolon_regex) || [];
              
              if (rows == null) {
                rows = temp_col.length;
              }

              temp_col.forEach((row, j) => {
                row = row.trim();
                temp_row = (is_decimal_point) ? parseFloat(row) : parseFloat(row.replace(",", "."));

                // if the value is not a numerical value and don't have single quotations marks then add quotes
                if (isNaN(temp_row) && (!(/^'.*'$/).test(row))) {
                  // remove the start and end double quotes
                  temp_row = row.replace(/^"(.*)"$/, "$1");
                  // add single quotes
                  temp_row = `'${temp_row}'`;
                }
                // if the value is not a numerical value but have have single quotations marks then use the original value
                // if the value es a numerical value then use the original value
                else {
                  if (!(is_decimal_point)) {
                    row = row.replace(",", ".");
                  }
                  temp_row = row;
                }

                this.expresion.push( parser.parse(`${this.id}[${cols},${j}]:=${temp_row}`) );
              });

              cols++;
            }
          }

          this.rows = parser.parse(""+rows);
          this.columns = parser.parse(""+cols);
        }
    
        // if the file has no content or could not be read
        if ( (response == null) || ((response.length == 1) && (response[0] == "")) ) {
          this.expresion = [];
          this.rows = this.columns = parser.parse("0");
        }
      }
      // parse the expression
      else {
        this.expresion = descartesJS.splitInstructions(parser, this.expresion);
        rows = evaluator.eval(this.rows);
        cols = evaluator.eval(this.columns);
      }

      mat = [];
      mat.type = "matrix";

      for (let j=0, k=cols; j<k; j++) {
        mat[j] = Array(rows).fill(0);
      }
      evaluator.matrices[this.id] = mat;
      
      this.update();
    }

    /**
     * Update the matrix
     */
    update() {
      evaluator = this.evaluator;

      mat = evaluator.matrices[this.id];
      mat.rows = evaluator.eval(this.rows);
      mat.cols = evaluator.eval(this.columns);

      evaluator.setVariable(this.id + ".filas", mat.rows);
      evaluator.setVariable(this.id + ".columnas", mat.cols);

      for (let exp_i of this.expresion) {
        evaluator.eval(exp_i);
      }
    }
  }

  descartesJS.Matrix = Matrix;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  class Function extends descartesJS.Auxiliary {
    /**
     * Descartes function
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the auxiliary
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);

      const self = this;
      let evaluator = self.evaluator;
      let parser = evaluator.parser;

      let parPos = self.id.indexOf("(");
      self.name = self.id.slice(0, parPos);
      self.params = self.id.slice(parPos+1, self.id.indexOf(")"));
      self.domain = (self.range) ? parser.parse(self.range) : parser.parse("1");

      self.params = (self.params == "") ? [] : self.params.split(",");
      
      self.numParams = self.params.length;

      // if do not have an algorithm ignore the init, doExpr and whileExpr values
      if (!self.algorithm) {
        self.init = self.doExpr = self.whileExpr = "";
      }

      descartesJS.parseExpr(self, self, parser);
        
      self.expresion = parser.parse(self.expresion);

      let max_ite;

      self.functionExec = function() {
        let ite = 0;

        if (self.numParams <= arguments.length) {
          // saves the private variables
          let localVars = [];
          for (let expr of self.privateVars) {
            localVars.push( evaluator.getVariable(expr) );
            // assign 0 to all the local variables
            evaluator.setVariable(expr, 0);
          }

          // saves the variable values ​​that have the same names as function parameters
          let paramsTemp = [];
          self.params.forEach((paramName, i) => {
            paramsTemp.push( evaluator.getVariable(paramName) );
            // associated input parameters of the function with parameter names
            evaluator.setVariable(paramName, arguments[i]);
          });
          
          for (let expr of self.init) {
            evaluator.eval(expr);
          }

          max_ite = evaluator.getVariable("_NUM_MAX_ITE_ALG_") || 100000;

          do {
            for (let expr of self.doExpr) {
              evaluator.eval(expr);
            }

            if (++ite > max_ite) {
              console.warn(`se ha excedido el límite de ${max_ite} repeticiones en la función «${self.name}»`);
              return 0;
            }
          }
          while (evaluator.eval(self.whileExpr) > 0);

          // evaluates the return value
          let result = evaluator.eval(self.expresion);
          descartesJS.rangeOK = evaluator.eval(self.domain);

          // restore the variable values that have the same names as function parameters
          self.params.forEach((paramName, i) => {
            evaluator.setVariable(paramName, paramsTemp[i]);
          });

          // restore the local variable values
          self.privateVars.forEach((paramName, i) => {
            evaluator.setVariable(paramName, localVars[i]);
          });
        
          return result;
        }
        
        return 0;
      }
      
      evaluator.setFunction(self.name, self.functionExec);
    }
  }

  descartesJS.Function = Function;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let max_ite;
  let evaluator;

  class Algorithm extends descartesJS.Auxiliary {
    /**
     * Descartes algorithm
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the auxiliary
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);

      descartesJS.parseExpr(this, this, this.evaluator.parser);
    }

    // create the function to exec when the algorithm evaluates
    algorithmExec() {
      let ite = 0;
      evaluator = this.evaluator;
      max_ite = evaluator.getVariable("_NUM_MAX_ITE_ALG_") || 100000;

      for (let expr of this.init) {
        evaluator.eval(expr);
      }

      do {
        for (let expr of this.doExpr) {
          evaluator.eval(expr);
        }

        if (++ite > max_ite) {
          console.warn(`se ha excedido el límite de ${max_ite} repeticiones en el algoritmo «${this.name}»`);
          return 0;
        }
      }
      while (evaluator.eval(this.whileExpr) > 0);
    }
    
    /**
     * Update the algorithm
     */
    update() {
      this.algorithmExec();
      
      if (this.evaluate == "onlyOnce") {
        this.update = ()=>{};
      }
    }
  }

  descartesJS.Algorithm = Algorithm;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  class Event extends descartesJS.Auxiliary {
    /**
     * Descartes event
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the auxiliary
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);
      
      const self = this;
      let evaluator = self.evaluator;
      
      delete(self.evaluate);
      self.condition = evaluator.parser.parse(self.condition);
      self.lastEval = false;

      self.action = self.parent.lessonParser.parseAction(self);
      
      // if the type of evaluation is onlyOnce
      if (self.execution == "onlyOnce") {
        self.eventExec = function() {
          if ( (!self.lastEval) && (self.evaluator.eval(self.condition) > 0) ) {
            self.lastEval = true;
            self.action.execute();
          }
        }
      }
      
      // if the type of evaluation is alternate
      else if (self.execution == "alternate") {
        self.eventExec = function() {
          const cond = (self.evaluator.eval(self.condition) > 0);

          // if the condition was true and the last time was not executed, then the event is executed
          if ((cond) && (!self.lastEval)) {
            self.action.execute();
            self.lastEval = true;
          }
          // if already run once and the condition is evaluated to false, then rerun the event
          else if ((!cond) && (self.lastEval)) {
            self.lastEval = false;
          }
        }
      }

      // if the type of evaluation is always
      else if (self.execution == "always") {
        self.eventExec = function() {
          if (self.evaluator.eval(self.condition) > 0) {
            self.action.execute();
          }
        }
      }
    }
    
    /**
     * Update the event
     */
    update() {
      this.eventExec();
    }
  }

  descartesJS.Event = Event;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  class Library extends descartesJS.Auxiliary {
    /**
     * Descartes Library
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the auxiliary
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);

      let filename = values.file;
      let response = null;

      if (filename) {
        // the lib is embedded in the webpage
        let libElement = document.getElementById(filename);
        
        if ((libElement) && (libElement.type == "descartes/library")) {
          response = libElement.text;
        }
        // the lib is in an external file
        else {
          response = descartesJS.openFile(filename);
        }
      }

      if (response) {
        response = ((descartesJS.convertHTMLEntities(response)).replace(/\r/g, "")).split("\n");

        // create the elements
        for (let element of response) {
          if (element.trim() != "") {
            parent.lessonParser.parseAuxiliar(element);
          }
        }
      }
    }
  }

  descartesJS.Library = Library;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let evaluator;
  let tempParam;
  let ctx;
  let cosTheta;
  let senTheta;

  class Graphic {
    /**
     * Descartes graphics
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the graphic
     */
    constructor(parent, values) {
      this.parent = parent;
      this.evaluator = parent.evaluator;

      let parser = this.evaluator.parser;

      this.spaceID = this.type = this.trace = this.family = this.text = "";

      this.background = this.visible = this.editable = false;

      this.drawif = parser.parse("1");

      this.abs_coord = (values && values.type && values.type.toLowerCase() == "text");

      this.color = new descartesJS.Color("20303a");

      this.expresion = parser.parse("(0,0)");

      this.family_interval = parser.parse("[0,1]");

      this.family_steps = parser.parse("8");

      this.font = "SansSerif,PLAIN," + ((this.parent.version >= 5) ? "18" : "12");

      this.fixed = true;

      this.decimals = parser.parse("2");

      // assign the values to replace the defaults values of the object
      Object.assign(this, values);

      // get the space of the graphic
      this.space = this.getSpace();

      // get the canvas
      this.canvas = (this.background) ? this.space.backCanvas : this.space.canvas;
      this.ctx = this.canvas.getContext("2d");

      // if the object has trace, then get the background canvas render context
      if (this.trace) {
        this.traceCtx = this.space.backCtx;
      }

      // get a Descartes font
      this.font_str = this.font;
      this.font = descartesJS.convertFont(this.font);

      // get the font size
      this.fontSize = this.font.match(/([\d\.]+)px/);
      this.fontSize = (this.fontSize) ? parseFloat(this.fontSize[1]) : 10;

      this.font_style = descartesJS.getFontStyle(this.font_str.split(",")[1]);

      if ((typeof(this.bold) == "boolean") || (typeof(this.italics) == "boolean")) {
        this.font_style = ((this.italics) ? "Italic " : "") + ((this.bold) ? "Bold " : "");
      }
      if (!this.font_family) {
        this.font_family = this.font_str.split(",")[0];
      }
      this.font_family = descartesJS.getFontName(this.font_family);

      if (typeof(this.font_size) == "undefined") {
        this.font_size = parent.evaluator.parser.parse(""+this.fontSize);
      }
    }

    /**
     * Get the space to which the graphic belongs
     * return {Space} return the space to which the graphic belongs
     */
    getSpace() {
      for (const element of this.parent.spaces) {
        if (element.id == this.spaceID) {
          return element;
        }
      }

      // if do not find the identifier, return the first space
      return this.parent.spaces[0];
    }

    /**
     * Get the family values of the graphic
     */
    getFamilyValues() {
      evaluator = this.evaluator;
      [this.fInf, this.fSup] = evaluator.eval(this.family_interval)[0];
      this.fSteps = Math.round(evaluator.eval(this.family_steps));
      this.fSep = (this.fSteps > 0) ? (this.fSup - this.fInf)/this.fSteps : 0;
    }

    /**
     * Auxiliary function for draw a family graphic
     * @param {CanvasRenderingContext2D} ctx the render context to draw
     * @param {String} fill the fill color of the graphic
     * @param {String} stroke the stroke color of the graphic
     */
    drawFamilyAux(ctx, fill, stroke) {
      evaluator = this.evaluator;

      // update the family values
      this.getFamilyValues();

      // save the las value of the family parameter
      tempParam = evaluator.getVariable(this.family);

      if (this.fSteps >= 0) {
        // draw all the family members of the graphic
        for (let i=0, l=this.fSteps; i<=l; i++) {
          // update the value of the family parameter
          evaluator.setVariable(this.family, this.fInf + (i*this.fSep));

          // if the condition to draw if true then update and draw the graphic
          if ( evaluator.eval(this.drawif) > 0 ) {
            // update the values of the graphic
            this.update();
            // draw the graphic
            this.drawAux(ctx, fill, stroke);
          }
        }
      }

      evaluator.setVariable(this.family, tempParam);
    }

    /**
     * Draw the graphic
     * @param {String} fill the fill color of the graphic
     * @param {String} stroke the stroke color of the graphic
     */
    draw(fill, stroke) {
      this._helperDraw(fill, stroke);
    }

    /**
     * Draw the trace of the graphic
     * @param {String} fill the fill color of the graphic
     * @param {String} stroke the stroke color of the graphic
     */
    drawTrace(fill, stroke) {
      this._helperDraw(fill, stroke, true);
    }

    /**
     * 
     */
    _helperDraw(fill, stroke, trace) {
      ctx = (!trace) ? this.ctx : this.traceCtx;

      // if the graphic has a family
      if (this.family != "") {
        this.drawFamilyAux(ctx, fill, stroke);
      }
      // if the graphic has not a family
      else {
        // if the condition to draw is true
        if ( this.evaluator.eval(this.drawif) > 0 ) {
          // update the values of the graphic
          this.update();
          // draw the graphic
          this.drawAux(ctx, fill, stroke);
        }
      }

      // restore the stoke style
      ctx.setLineDash([]);
    }

    /**
     * 
     */
    rotate(x, y, angle) {
      cosTheta = Math.cos(angle);
      senTheta = Math.sin(angle);

      return {
        x : x*cosTheta - y*senTheta,
        y : x*senTheta + y*cosTheta
      };
    }

    /**
     *
     */
    dashStyle(ctx=this.ctx) {
      ctx.lineCap = "butt";

      switch (this.lineDash) {
        case "dot":
          ctx.setLineDash([ctx.lineWidth, ctx.lineWidth]);
        break;
        case "dash":
          ctx.setLineDash([ctx.lineWidth * 4, ctx.lineWidth * 3]);
        break;
        case "dash_dot":
          ctx.setLineDash([ctx.lineWidth * 4, ctx.lineWidth * 2, ctx.lineWidth, ctx.lineWidth * 2]);
        break;
        default:
          ctx.lineCap = "round";
          ctx.setLineDash([]);
        break;
      }
    }
  }

  descartesJS.Graphic = Graphic;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  const regExpImage = /[\w\.\-//]*(\.png|\.jpg|\.gif|\.svg|\.webp)/gi;

  /**
   * 
   */
  function tokenizeAndPrefix(tokens, macroName, extra_ids=[]) {
    for (let tokens_i of tokens) {
      if (
        ((tokens_i.type == "identifier") && (!(extra_ids.includes(tokens_i.value) || descartesJS.reservedIds.includes(tokens_i.value)))) ||
        (/^(R|G|B)$/).test(tokens_i.value)
      ) {
        tokens_i.value = `${macroName}.${tokens_i.value}`;
      }
    }
    return tokens;
  }

  /**
   * 
   */
  function funReplaceRTFExpr(str, m1, tokenizer, macroName) {
    let tokens = tokenizeAndPrefix(
      tokenizer.tokenize(m1.replace(/\&squot;/g, "'")),
      macroName
    );

    return (str.startsWith("\\expr") ? "\\expr " : "\\decimals ") + tokenizer.flatTokens(tokens);
  }

  class BaseMacro extends descartesJS.Graphic {
    /**
     * Constructor base para Macros 2D y 3D.
     */
    constructor(parent, values, graphicParserMethod, graphicTypeRegExp) {
      super(parent, values);

      this.hasExpresion = this.hasExpresion || false;

      this.graphics = [];

      // assign the values to replace the defaults values of the object
      Object.assign(this, values);

      this.hasExpresion = (this.expresion !== undefined);

      // if the expression is empty, don't do anything
      if (!this.hasExpresion) {
        return;
      }

      // if the macro name was not specified as a string, then adds single quotes to turn it into string
      if (this.expresion[0] != "'") {
        this.expresion = `'${this.expresion}'`;
      }
      this.expresion = this.evaluator.parser.parse(this.expresion);

      const filename = this.evaluator.eval(this.expresion);
      let response;

      if (filename) {
        // the macro is embedded in the webpage
        let macroElement = document.getElementById(filename);

        if ((macroElement) && (macroElement.type == "descartes/macro")) {
          response = macroElement.text;
        }
        // the macro is in an external file
        else {
          response = descartesJS.openFile(filename);
        }
      }

      // if it was possible to read the macro
      if (response) {
        let tmpResponse = (descartesJS.convertHTMLEntities(response)).replace(/\r/g, "").split("\n");

        // maintain only the lines that have information for the macro
        response = [];

        let lessonParser = parent.lessonParser;
        let tokenizer = new descartesJS.Tokenizer();
        let tmpSplitLine;

        for (let tmpResponse_i of tmpResponse) {
          if (tmpResponse_i.includes("=")) {
            tmpSplitLine = lessonParser.split(tmpResponse_i);

            for (let tmpSplitLine_i of tmpSplitLine) {
              if ( (tmpSplitLine_i) && (tmpSplitLine_i.length > 1) && (["id", "type"].includes(babel[tmpSplitLine_i[0]])) ) {
                response.push(tmpSplitLine);
                break;
              }
            }
          }
        }

        let respText;
        let isID;
        let isSurface;
        let propName;
        let propValue;
        let babelResp;
        let dotIndex;
        let tmpTokensRespText;
        let tmpTokens;
        let tmpTokensArray;

        // Process and add prefix to expressions
        for (let i=0, l=response.length; i<l; i++) {
          respText = response[i] || [];

          isID = ((respText) && (respText[0]) && (respText[0][0] == "id"));
          isSurface = false; // Only true for 3D

          for (let j=0, k=respText.length; j<k; j++) {
            propName  = respText[j][0];
            propValue = respText[j][1];

            // if the parameters have a dot
            dotIndex = propName.indexOf(".");
            if ((dotIndex != -1) && (!isID)) {
              babelResp = babel[propName.slice(dotIndex + 1)];
              respText[j][0] = `${this.name}.${propName}`;
            }
            else {
              babelResp = babel[propName];
            }

            if ((babelResp == "type") && (babel[propValue] == "surface")) {
              isSurface = true;
            }

            // parameters exceptions, do not add prefix
            if (graphicParserMethod.includes("3D")) {
              if (
                (babelResp == "font") ||
                (babelResp == "font_family") ||
                (((babelResp == "fill") || (babelResp == "color") || (babelResp == "backcolor") || (babelResp == "arrow")) && (respText[j][1].charAt(0) != "(")) ||
                ((babelResp == "file") && (respText[j][1].match(regExpImage))) ||
                ((babelResp != "id") && (babel[respText[j][1]] !== undefined))
              ) {
                if ((babelResp != "width") && (babelResp != "height") && (babelResp != "length")) {
                  continue;
                }
              }
            }
            else {
              if (
                (babelResp == "font") ||
                (babelResp == "font_family") ||
                (((babelResp == "fill") || (babelResp == "color") || (babelResp == "border") || (babelResp == "arrow")) && (respText[j][1].charAt(0) != "(")) ||
                ((babelResp == "file") && (respText[j][1].match(regExpImage))) ||
                ((babelResp != "id") && (babel[respText[j][1]] !== undefined))
              ) {
                if (babelResp != "radius") {
                  continue;
                }
              }
            }

            if (isSurface && babelResp == "expresion") {
              let splitExp = respText[j][1].split(" ");
              let new_exp = "";

              for (let split_i=0, split_l=splitExp.length; split_i<split_l; split_i++) {
                let tmpTokensArray = splitExp[split_i].replace(/\&squot;/g, "'").split(";");

                for (let tmpI=0, tmpL=tmpTokensArray.length; tmpI<tmpL; tmpI++) {
                  tmpTokens = tokenizer.tokenize(tmpTokensArray[tmpI].replace(/\\n/g, ";"));
                  tmpTokens = tokenizeAndPrefix(tmpTokens, this.name, ((graphicParserMethod.includes("3D"))?["x", "y", "z", "u", "v"]:[])
                  );

                  tmpTokensArray[tmpI] = tokenizer.flatTokens(tmpTokens); 
                }

                new_exp += tmpTokensArray.join(";") + " ";
              }

              respText[j][1] = new_exp;
              continue;
            }

            // is a text
            if (babelResp == "text") {
              // If the text is RTF, it must be processed differently
              if (propValue.includes("{\\rtf1")) {
                propValue = propValue
                  .replace(/\\expr\s*([a-zA-Z_0-9\u00C0-\u021B+*/%|&^#!?:()><.'\+\-]*)/gi, (str, m1) => funReplaceRTFExpr(str, m1, tokenizer, this.name))
                  .replace(/\\decimals\s*([a-zA-Z_0-9\u00C0-\u021B+*/%|&^#!?:()><.'\+\-]*)/gi, (str, m1) => funReplaceRTFExpr(str, m1, tokenizer, this.name));
              }
              // simple text
              else {
                tmpTokensRespText = getTxtEleMacros(propValue);

                for (let ttrt=0, lttrt=tmpTokensRespText.length; ttrt<lttrt; ttrt++) {
                  tmpTokens = tokenizer.tokenize(tmpTokensRespText[ttrt].replace(/\&squot;/g, "'"));
                  tmpTokens = tokenizeAndPrefix(tmpTokens, this.name);

                  // remove quotes and add square brackets
                  tmpTokensRespText[ttrt] = (tokenizer.flatTokens(tmpTokens)).replace(/&squot;/g, "'").replace(/'\+\(/g, "[").replace(/\)\+'/g, "]");
                  tmpTokensRespText[ttrt] = tmpTokensRespText[ttrt].slice(1, -1);
                }

                propValue = tmpTokensRespText.join("");
              }
            }
            // the token is not a text
            else {
              tmpTokensArray = propValue.replace(/\&squot;/g, "'").split(";");

              for (let tmpI=0, tmpL=tmpTokensArray.length; tmpI<tmpL; tmpI++) {
                tmpTokens = tokenizer.tokenize(tmpTokensArray[tmpI].replace(/\\n/g, ";"));
                tmpTokens = tokenizeAndPrefix(tmpTokens, this.name, ((graphicParserMethod.includes("3D"))?["Euler"]:[]));

                tmpTokensArray[tmpI] = tokenizer.flatTokens(tmpTokens);
              }
              propValue = tmpTokensArray.join(";");
            }

            respText[j][1] = propValue;
          }
        }

        let tempResp;
        let isGraphic;

        // flat the expressions to obtain a string
        for (let i=0, l=response.length; i<l; i++) {
          if (response[i][0]) {
            tempResp = "";
            isGraphic = false;

            for (let j=0, k=response[i].length; j<k; j++) {
              // if the object has a type and is of the graphic type, then is a graphic object
              if ((!isGraphic) && (babel[response[i][j][0]] == "type") && (graphicTypeRegExp.includes(`-${babel[response[i][j][1]]}-`))) {
                isGraphic = true;
              }
              tempResp += `${response[i][j][0]}='${response[i][j][1]}' `;
            }

            response[i] = tempResp + ((isGraphic) ? ` space='${this.spaceID}'` : "");

            // build and add the graphic elements to the space
            if (isGraphic) {
              this.graphics.push(lessonParser[graphicParserMethod](response[i], this.abs_coord, this.background, this.inirot));
            }
            // build and add the auxiliaries to the scene
            else {
              lessonParser.parseAuxiliar(response[i]);
            }
          }
        }
      }
    }
  }

  /**
   * Helper function to get the text in macros
   */
  function getTxtEleMacros(text) {
    let txtEleMacros = [];
    let txt = "'";
    let pos = 0;
    let lastPos = 0;
    let ignoreSquareBracket = -1;
    let charAt;
    let charAtAnt;

    while (pos < text.length) {
      charAt = text[pos];
      charAtAnt = text[pos-1];

      // \[ OR \]
      if ( (charAtAnt == "\\") && ((charAt == "[") || (charAt == "]")) ) {
        txtEleMacros.push(`'${text.slice(lastPos, pos-1)}${charAt}'`);
        lastPos = pos+1;
      }

      // if find an open square bracket
      else if (charAt == "[") {
        if (ignoreSquareBracket == -1) {
          txtEleMacros.push(`'${text.slice(lastPos, pos)}'`);
          lastPos = pos;
        }
        ignoreSquareBracket++;
      }

      // if find a close square bracket add the string +'
      else if ((charAt == "]") && (ignoreSquareBracket == 0)) {
        txtEleMacros.push(`[${text.slice(lastPos, pos+1)}]`);
        lastPos = pos+1;
        ignoreSquareBracket--;
      }

      else if (charAt == "]") {
        if (ignoreSquareBracket >= 0) {
          ignoreSquareBracket--;
        }
        txt += charAt;
      }

      else {
        txt += charAt;
      }

      pos++;
    }

    txtEleMacros.push(`'${text.slice(lastPos, pos)}'`);
    return txtEleMacros;
  }

  descartesJS.BaseMacro = BaseMacro;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let b;
  let tempParam;

  let evaluator;
  let parser;
  let space;
  let width;
  let savex;
  let savey;
  let w;
  let h;
  let dx;
  let dy;
  let q0;
  let qb;
  let t;
  let Q;
  let q;
  let q_ij;
  let Qx;
  let Qy;
  let t0;
  let zeroVisited;
  let side;
  let changeSide;
  let Px;
  let Py;
  let i;
  let j;
  
  let Qxa;
  let Qya;
  let secondVisit;
  let Qsx;
  let Qsy;
  let np;
  let dist;
  let ds;

  class Equation extends descartesJS.Graphic {
    /**
     * A Descartes equation
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the equation
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);

      this.width = this.width || parent.evaluator.parser.parse("1");
      this.fillP = this.fillP || "";
      this.fillM = this.fillM || "";

      // parse the expression and build a newton evaluator
      this.parseExpression();

      // Descartes 2 visible
      this.visible = ((this.parent.version == 2) && (this.visible == undefined)) ? true : this.visible;
      if (this.visible) {
        this.registerTextField();
      }

      q0 = new descartesJS.R2();
      qb = new descartesJS.R2();
      t  = new descartesJS.R2();
      Q  = new descartesJS.R2();
      q_ij = new descartesJS.R2();

      this.cInd = 0;
    }

    /**
     * Parse the expression and build a newton evaluator
     */
    parseExpression() {
      if (this.expresion.type == "compOperator") {
        let left  = this.expresion.childs[0];
        let right = this.expresion.childs[1];

        if ( (left.type == "identifier") && (left.value == "y") && (!right.contains("y")) ) {
          this.funExpr = right;
          this.of_y = false;
          this.drawAux = this.drawAuxFun;
        }
        else if ( (right.type == "identifier") && (right.value == "y") && (!left.contains("y")) ) {
          this.funExpr = left;
          this.of_y = false;
          this.drawAux = this.drawAuxFun;
        }
        else if ( (left.type == "identifier") && (left.value == "x") && (!right.contains("x")) ) {
          this.funExpr = right;
          this.of_y = true;
          this.drawAux = this.drawAuxFun;
        }
        else if ( (right.type == "identifier") && (right.value == "x") && (!left.contains("x")) ) {
          this.funExpr = left;
          this.of_y = true;
          this.drawAux = this.drawAuxFun;
        }
      }

      this.newt = new descartesJS.R2Newton(this.evaluator, this.expresion);
    }

    /**
     * Update the equation
     */
    update() { }

    /**
     * Draw the equation (special case of the draw defined in Graphic)
     */
    draw() {
      // if the equation has a family
      if (this.family != "") {
        this.drawFamilyAux(this.ctx, this.fill, this.color);
      }
      // if the equation has not a family
      else  {
        // update the values of the equation
        this.update();
        // draw the equation
        this.drawAux(this.ctx, this.fill, this.color);
      }
    }

    /**
     * Auxiliary function for draw a family graphic
     * @param {CanvasRenderingContext2D} ctx the render context to draw
     * @param {String} fill the fill color of the graphic
     * @param {String} stroke the stroke color of the graphic
     */
    drawFamilyAux(ctx, fill, stroke) {
      evaluator = this.evaluator;

      // update the family values
      this.getFamilyValues();

      // save the las value of the family parameter
      tempParam = evaluator.getVariable(this.family);

      if (this.fSteps >= 0) {
        // draw all the family members of the graphic
        for (let i=0, l=this.fSteps; i<=l; i++) {
          // update the value of the family parameter
          evaluator.setVariable(this.family, this.fInf+(i*this.fSep));

          // update the values of the graphic
          this.update();
          // draw the graphic
          this.drawAux(ctx, fill, stroke);
        }
      }

      evaluator.setVariable(this.family, tempParam);
    }

    /**
     * Draw the trace of the equation
     */
    drawTrace() {
      super.drawTrace(this.fill, this.trace)
    }

    /**
     * Auxiliary function for draw an non explicit equation
     * @param {CanvasRenderingContext2D} ctx rendering context on which the equation is drawn
     * @param {String} fill the fill color of the equation
     * @param {String} stroke the stroke color of the equation
     */
    drawAux(ctx, fill, stroke) {
      //
      if ( this.evaluator.eval(this.drawif) <= 0 ) {
        return;
      }
      //
      this.cInd = 0;

      evaluator = this.evaluator;
      parser = evaluator.parser;
      space = this.space;
      width = evaluator.eval(this.width);

      ctx.strokeStyle = this.color.getColor();
      ctx.lineWidth = width;

      savex = evaluator.getVariable("x");
      savey = evaluator.getVariable("y");

      // w = space.w;
      // h = space.h;
      w = space.w +24;
      h = space.h +24;

      /**
      dx = w/9;
      if (dx < 3) {
        dx = 3;
      }
      dy = h/7;
      if (dy < 3) {
        dy = 3;
      }
      */
const TOTAL = 64;
const ratio = h / w;

// Find the number of partitions in each axis
let divX = Math.round(Math.sqrt(TOTAL / ratio));
let divY = Math.round(Math.sqrt(TOTAL * ratio));

// Guarantee that there are at least 2 partitions
divX = Math.max(2, divX);
divY = Math.max(2, divY);

dx = w / divX;
dy = h / divY;
if (dx < 3) {
  dx = 3;
}
if (dy < 3) {
  dy = 3;
}

      if (this.cInd == 0) {
        b = [];
        this.cInd++;
      }
      else {
        this.cInd = (this.cInd+1)%10000000;
      }

      q0.set(0, 0);
      qb.set(0, 0);
      t.set(0, 0);

      np = 8;
      dist = 0.25;
      ds = np;
      if (!this.abs_coord) {
        dist = dist/space.scale;
        ds = ds/space.scale;
      }

      // init the canvas path
      ctx.beginPath();

      for (j=parseInt(dy/2); j<h; j+=dy) {
        for (i=parseInt(dx/2); i<w; i+=dx) {
          if (this.abs_coord) {
            q_ij.set(i, j);
            q = this.newt.findZero(q_ij, dist);
            if (q == null) {
              continue;
            }
            evaluator.setVariable("x", q.x);
            evaluator.setVariable("y", q.y);
            Q.set(q.x, q.y);
          }
          else {
            q_ij.set(space.getRelativeX(i), space.getRelativeY(j));
            q = this.newt.findZero(q_ij, dist);
            if (q == null) {
              continue;
            }
            evaluator.setVariable("x", q.x);
            evaluator.setVariable("y", q.y);
            Q.set(space.getAbsoluteX(q.x), space.getAbsoluteY(q.y));
          }

          Qx = Q.ix();
          Qy = Q.iy();

          // if ((Qx>=0) && (Qx<w) && (Qy>=0) && (Qy<h)) {
          if ((Qx>=-12) && (Qx<w+24) && (Qy>=-12) && (Qy<h+24)) {
            // if (b[Qx + Qy*space.w]) {
            if (b[Qx+12 + (Qy+12)*space.w] == this.cInd) {
              continue; // zero already detected
            }
            // b[Qx + Qy*space.w] = true;
            b[Qx+12 + (Qy+12)*space.w] = this.cInd;
          }

          if (descartesJS.rangeOK) {
            ctx.moveTo(Qx, Qy);
            ctx.lineTo(Qx, Qy);
          }

          q0.x = q.x;
          q0.y = q.y;
          qb.x = q.x;
          qb.y = q.y;

          // t=t0= Unit Tangent Vector
          t0 = this.newt.getUnitNormal();
          if (t0.x==0 && t0.y==0) {
            continue; /* Zero normal vector */
          }

          t0.rotL90();
          t.x = t0.x;
          t.y = t0.y;

          zeroVisited = 0;
          side = 0;
          changeSide = false;

          while (side < 2)  {
            if (changeSide) {
              // Invert Unit Tangent Vector
              t.x = -t0.x;
              t.y = -t0.y;

              q.x = q0.x;
              q.y = q0.y;

              qb.x = q.x;
              qb.y = q.y;

              if (this.abs_coord) {
                Q.set(q.x, q.y);
              }
              else {
                Q.set(space.getAbsoluteX(q.x), space.getAbsoluteY(q.y));
              }

              Qx = Q.ix();
              Qy = Q.iy();
              changeSide = false;
              zeroVisited = 0;
            }

            q.x+=ds*t.x;
            q.y+=ds*t.y;

            q = this.newt.findZero(q, dist);
            if (q == null) {
              continue;
            }

            evaluator.setVariable("x", q.x);
            evaluator.setVariable("y", q.y);

            t.x = q.x-qb.x;
            t.y = q.y-qb.y;
            t.normalize(); // update Unit Tangent Vector

            if ((t.x==0) && (t.y==0)) {
              break; /* Zero tangent vector */
            }

            qb.x = q.x;
            qb.y = q.y;

            if (this.abs_coord) {
              Q.set(q.x, q.y);
            } else {
              Q.set(space.getAbsoluteX(q.x), space.getAbsoluteY(q.y));
            }

            Px = parseInt(Q.ix());
            Py = parseInt(Q.iy());

            if ((Px!=Qx) || (Py!=Qy)) {
              Qxa = Qx;
              Qya = Qy;
              Qx = Px;
              Qy = Py;

              // if ((Qx>=0) && (Qx<w) && (Qy>=0) && (Qy<h)) {
              if ((Qx>=-12) && (Qx<w+24) && (Qy>=-12) && (Qy<h+24)) {
                zeroVisited = 0;

                // secondVisit = b[Qx + Qy*space.w];
                secondVisit = b[Qx+12 + (Qy+12)*space.w];

                // b[Qx + Qy*space.w] = true;
                b[Qx+12 + (Qy+12)*space.w] = this.cInd;

                for (let s=1; s<np; s++) {
                  Qsx = Qxa + Math.round((Qx-Qxa)*s/np);
                  Qsy = Qya + Math.round((Qy-Qya)*s/np);
                  if ((0<=Qsx) && (Qsx<w) && (0<=Qsy) && (Qsy<h)) {
                    // b[Qsx + Qsy*space.w] = true;
                    b[Qsx+12 + (Qsy+12)*space.w] = this.cInd;
                  }
                }

                if (descartesJS.rangeOK) {
                  ctx.moveTo(Qxa, Qya);
                  ctx.lineTo(Qx, Qy);
                }

                if (secondVisit == this.cInd) {
                  break;
                }
              }
              else {
                changeSide = true;
                side++; /* Zero out of bounds */
              }
            }
            else if ( ++zeroVisited > 4 ) {
              changeSide = true;
              side++; /* Stationary Zero */
            }
          }
        }
      }

      ctx.stroke();

      // restore x and y values
      evaluator.setVariable("x", savex);
      evaluator.setVariable("y", savey);
    }

    /**
     *
     */
    X(size, x, abs_coord) {
      if (!abs_coord) {
        x = (this.space.w/2+this.space.Ox) + this.space.scale*x;
      }
      if (x < -size) {
        x = -size;
      }
      if (x > this.space.w+size) {
        x = this.space.w+size;
      }

      return x;
    }

    /**
     *
     */
    Y(size, y, abs_coord) {
      if (!abs_coord) {
        y = (this.space.h/2+this.space.Oy) - this.space.scale*y;
      }
      if (y < -size) {
        y = -size;
      }
      if (y > this.space.h+size) {
        y = this.space.h+size;
      }

      return y;
    }

    /**
     *
     */
    XX(size, v, abs_coord) {
      return Math.round(this.X(size, v, abs_coord));
    }

    /**
     *
     */
    YY(size, v, abs_coord) {
      return Math.round(this.Y(size, v, abs_coord));
    }

    /**
     *
     */
    extrapolate(cond, X, Y, F, v, dx) {
      evaluator = this.evaluator;
      let saveX = evaluator.getVariable(X);
      let dxx = dx/2;
      let Dx = 0;
      let vv = v;
      let xa;
      let x;
      let ok;
      let vva;
      let minmax;
      let sing;

      while (Math.abs(dxx)>1E-15) {
        xa = evaluator.getVariable(X);
        x  = evaluator.getVariable(X) + dxx;

        evaluator.setVariable(X, x);

        ok = true;

        try {
          vva = vv;
          vv = evaluator.eval(this.funExpr);
          evaluator.setVariable(Y, vv);

          if (evaluator.eval(cond) > 0) {
            minmax = new descartesJS.R2(Math.min(vva, vv), Math.max(vva, vv));
            sing = 0;

            if (dx>0) {
              sing = this.Singularity(Math.abs(dxx), X, F, xa, vva, x, vv, minmax);
            }
            else {
              sing = this.Singularity(Math.abs(dxx), X, F, x, vv, xa, vva, minmax);
            }
            if (sing > 0) {
              ok = false;
            }
          }
          else {
            ok = false;
          }
        }
        catch (e) {
          ok = false;
        }

        if (ok) {
          Dx += dxx;
        }
        else {
          evaluator.setVariable(X, xa);
        }
        dxx/=2;
      }

      evaluator.setVariable(X, saveX);

      return new descartesJS.R2(Dx/Math.abs(dx), vv);
    }


    /**
     *
     */
    extrapolateOnSingularity(cond, X, Y, F, v, dx) {
      evaluator = this.evaluator;
      let saveX = evaluator.getVariable(X);
      let dxx = dx/2;
      let Dx = 0;
      let vv = v;
      let ok;
      let vva;

      while (Math.abs(dxx)>1E-15) {
        evaluator.setVariable(X, evaluator.getVariable(X) +dxx);
        ok = true;

        if (evaluator.eval(cond) > 0) {
          try {
            vva = vv;
            vv = evaluator.eval(this.funExpr);

            evaluator.setVariable(Y, vv);

            if (evaluator.eval(cond) <= 0) {
              ok = false;
            }
          }
          catch (e) {
            ok = false;
          }
        }
        else {
          ok = false;
        }

        if (ok) {
          Dx += dxx;
        }
        else {
          evaluator.setVariable(X, evaluator.getVariable(X)-dxx);
        }
        dxx/=2;
      }

      if (Dx == 0) {
        dxx = dx/2;
        Dx = dx;
        vv = v;

        while (Math.abs(dxx)>1E-15) {
          evaluator.setVariable(X, evaluator.getVariable(X)-dxx);

          let ok = true;

          if (evaluator.eval(cond) > 0) {
            try {
              vv = evaluator.eval(this.funExpr);
            }
            catch (e) {
              ok = false;
            }
          }
          else {
            ok = false;
          }

          if (ok) {
            Dx += -dxx;
          }
          else {
            evaluator.setVariable(X, evaluator.getVariable(X)+dxx);
          }
          dxx/=2;
        }
      }

      evaluator.setVariable(X, saveX);

      return new descartesJS.R2(Dx/Math.abs(dx), vv);
    }

    /**
     *
     */
    Singularity(e, X, F, a, va, b, vb, minmax) {
      evaluator = this.evaluator;

      if (isNaN(vb) || isNaN(va) || isNaN(minmax.y) || isNaN(minmax.x)) {
        return 2;
      }
      if (a >= b) {
        return 2;
      }
      let saveX = evaluator.getVariable(X);
      let disc = 0;

      try {
        if ( (Math.abs(b-a) < 1E-15) ||
            ( (Math.abs(b-a) < 1E-12) && (Math.abs(vb-va) > Math.abs(e)) )
          ) {
          evaluator.setVariable(X, saveX);
          return 1;
        }

        let ab2 = (a+b)/2;
        evaluator.setVariable(X, ab2);

        let auxv = NaN;

        try {
          auxv = evaluator.eval(this.funExpr);
        }
        catch (e) {
          return 2;
        }

        if (isNaN(auxv)) {
          return 5;
        }

        if (Math.abs(vb-va)>e) {  // detect jumps
          let epsilon = 1E-12;
          evaluator.setVariable(X, a-epsilon);
          let _v = evaluator.eval(this.funExpr);
          let _D = (va-_v)/epsilon;

          evaluator.setVariable(X, b+epsilon);
          let v_ = evaluator.eval(this.funExpr);
          let D_ = (v_-vb)/epsilon;
          let Dj = (vb-va)/(b-a);

          if ( (Math.abs(D_) < 10) || (Math.abs(_D) < 10) ) {
            if ( (D_ >= 0 && _D >= 0) || (D_ <= 0 && _D <= 0) ) {
              if (4*Math.abs(D_) < Math.abs(Dj)) {
                evaluator.setVariable(X, saveX);
                return 2;
              }
            }
          }
        }

        if (isNaN(minmax.x) || isNaN(minmax.y) || (isNaN(auxv))){
          return 2;
        }
        else if (!((minmax.x <= auxv) && (auxv <= minmax.y))) {
          evaluator.setVariable(X, ab2);
          minmax.x = Math.min(va, auxv);
          minmax.y = Math.max(va, auxv);
          let s1 = this.Singularity(e/2, X, F, a, va, ab2, auxv, minmax);

            evaluator.setVariable(X, b);
            minmax.x = Math.min(vb, auxv);
            minmax.y = Math.max(vb, auxv);
            let s2 = this.Singularity(e/2, X, F, ab2, auxv, b, vb, minmax);

            disc = Math.max(s1, s2);
          }
        }
      catch (exc) {
        disc = 1;
      }

      evaluator.setVariable(X, saveX)

      return disc;
    }

    /**
     * 
     */
    drawAuxFun(ctx, fill, stroke) {
      evaluator = this.evaluator;

      savex = evaluator.getVariable("x");
      savey = evaluator.getVariable("y");
      descartesJS.rangeOK = 1;

      let X = "x";
      let Y = "y";

      if (this.of_y) {
        X = "y";
        Y = "x";
      }

      let F = 0;
      let cond = (this.drawif);
      let width = evaluator.eval(this.width);

      let defa = false;
      let singa = 0;
      let Or = new descartesJS.R2((this.space.w/2+this.space.Ox), (this.space.h/2+this.space.Oy));
      let y0 = (this.of_y) ? Or.ix() : Or.iy();

      let y = 0;
      let ya = 0;
      let x = 0;
      let xa = 0;

      let dx = 1/this.space.scale;
      let Xr = dx*((this.of_y) ? (-this.space.h+Or.y) : -Or.x);
      let va = 0;

      if (this.abs_coord) {
        Xr = 0;
        dx = 1;
      }

      let def;
      let sing;
      let v;
      let min;
      let max;
      let minmax;
      let nya;
      let pn;
      let pa;

      let condWhile = (this.of_y) ? this.space.h+2 : this.space.w+2;
      while (x <= condWhile) {
        def = true;
        sing = 0;
        evaluator.setVariable(X, Xr);

        try {
          v = evaluator.eval(this.funExpr);

          // if (!isNaN(v) && (Math.abs(v) > 1e-6)) {
          if (!isNaN(v)) {
            evaluator.setVariable(Y, v);

            if ((evaluator.eval(this.drawif) > 0) && (descartesJS.rangeOK)) {
              if (defa) {
                min = Math.min(va, v);
                max = Math.max(va, v);
                minmax = new descartesJS.R2(min, max);

                sing = this.Singularity(dx, X, F, Xr-dx, va, Xr, v, minmax);

                if (sing == 0) {
                  if (va <= v) {
                    va = minmax.x;
                    v =  minmax.y;
                  }
                  else {
                    v = minmax.x;
                    va = minmax.y;
                  }

                  nya = parseInt( (this.of_y) ? this.XX(width, va, this.abs_coord) : this.YY(width, va, this.abs_coord) );
                  if (this.abs_coord) {
                    y = Math.round(v);
                  }
                  else {
                    y = parseInt( (this.of_y) ? this.XX(width, v, this.abs_coord) : this.YY(width, v, this.abs_coord) );
                  }

                  // fill the equation (fill minus)
                  if ((this.fillM) && (y>y0)) {
                    ctx.lineWidth = 1;
                    ctx.strokeStyle = this.fillM.getColor();
                    ctx.beginPath();
                    // Line(g[i],width,x,y0+1,x,y,of_y);
                    if (this.of_y) {
                      ctx.moveTo(y0+1, this.space.h-x+.5);
                      ctx.lineTo(y, this.space.h-x+.5);
                    }
                    else {
                      ctx.moveTo(x+.5, y0+1);
                      ctx.lineTo(x+.5, y);
                    }

                    ctx.stroke();
                  }
                  // fill maximums
                  if ((this.fillP) && (y<y0)) {
                    ctx.lineWidth = 1;
                    ctx.strokeStyle = this.fillP.getColor();
                    // Line(g[i],width,x,y0-1,x,y,of_y);
                    ctx.beginPath();
                    if (this.of_y) {
                      ctx.moveTo(y0-1, this.space.h-x+.5);
                      ctx.lineTo(y, this.space.h-x+.5);
                    }
                    else {
                      ctx.moveTo(x+.5, y0-1);
                      ctx.lineTo(x+.5, y);
                    }
                    ctx.stroke();
                  }

                  ctx.lineWidth = width;
                  ctx.strokeStyle = stroke.getColor();

                  ctx.beginPath();
                  // Line(g[i],width,xa,nya,x,y,of_y);
                  if (this.of_y) {
                    ctx.moveTo(nya+.5, this.space.h-xa);
                    ctx.lineTo(y+.5, this.space.h-x);
                  }
                  else {
                    ctx.moveTo(xa+.5, nya);
                    ctx.lineTo(x+.5, y);
                  }
                  ctx.stroke();
                }
                // sing == 1
                else if (sing == 1) {
                  evaluator.setVariable(X, Xr-dx);
                  pn = this.extrapolate(cond, X, Y, F, va, dx);
                  y = ( (this.of_y) ? this.XX(width, pn.y, this.abs_coord) : this.YY(width, pn.y, this.abs_coord) );
                  //
                  ctx.lineWidth = width;
                  ctx.strokeStyle = stroke.getColor();
                  
                  ctx.beginPath();
                  // Line(g[i],width,xa,ya, xa+(int)Math.round(pn.x),y,of_y);
                  if (this.of_y) {
                    ctx.moveTo(ya+.5, this.space.h-xa);
                    ctx.lineTo(y+.5, this.space.h-xa+Math.round(pn.x));
                  }
                  else {
                    ctx.moveTo(xa+.5, ya);
                    ctx.lineTo(xa+Math.round(pn.x)+.5, y);
                  }

                  evaluator.setVariable(X, Xr);
                  pa = this.extrapolate(cond, X, Y, F, v, -dx);
                  ya = ( (this.of_y) ? this.XX(width, pa.y, this.abs_coord) : this.YY(width, pa.y, this.abs_coord) );
                  y = ( (this.of_y) ? this.XX(width, v, this.abs_coord) : this.YY(width, v, this.abs_coord) );

                  //
                  ctx.lineWidth = width;
                  ctx.strokeStyle = stroke.getColor();
                  
                  ctx.beginPath();
                  // Line(g[i],width,x+(int)Math.round(pa.x),ya, x,y,of_y);
                  if (this.of_y) {
                    ctx.moveTo(ya+.5, this.space.h-x);
                    ctx.lineTo(y+.5, this.space.h-x);
                  }
                  else {
                    ctx.moveTo(x+.5, ya);
                    ctx.lineTo(x+.5, y);
                  }
                  ctx.stroke();
                }
                // sing == 2
                else if (sing == 2) {
                  y = ( (this.of_y) ? this.XX(width, v, this.abs_coord) : this.YY(width, v, this.abs_coord) );

                  //
                  ctx.lineWidth = width;
                  ctx.strokeStyle = stroke.getColor();
                  
                  ctx.beginPath();
                  // Line(g[i],width,x,y,x,y,of_y);
                  if (this.of_y) {
                    ctx.moveTo(ya+.5, this.space.h-x);
                    ctx.lineTo(y+.5, this.space.h-x);
                  }
                  else {
                    ctx.moveTo(x+.5, ya);
                    ctx.lineTo(x+.5, y);
                  }
                  ////////////////////
                  // ctx.stroke(); //
                  ////////////////////
                }
              }
              // defa == false; extrapolate forward
              else {
                pa = this.extrapolateOnSingularity(cond, X, Y, F, v, -dx);

                ya = (this.of_y) ? this.XX(width, pa.y, this.abs_coord) : this.YY(width, pa.y, this.abs_coord);
                y  = ( (this.of_y) ? this.XX(width, v, this.abs_coord) : this.YY(width, v, this.abs_coord) );

                //
                // Line(g[i],width,x+(int)Math.round(pa.x),ya,x,y,of_y);
                ctx.lineWidth = width;
                ctx.strokeStyle = stroke.getColor();
                
                ctx.beginPath();

                if (this.of_y) {
                  ctx.moveTo(ya, this.space.h-(x+Math.round(pa.x))+.5);
                  ctx.lineTo(y,  this.space.h-x+.5);
                }
                else {
                  ctx.moveTo(x+Math.round(pa.x), ya);
                  ctx.lineTo(x, y);
                }
                ctx.stroke();
              }

              va = v;
            }

            else {
              def = false;
            }
          }
        }
        catch(e) {
          def = false;
        }

        if (defa && !def) {
          evaluator.setVariable(X, Xr-dx);
          evaluator.setVariable(Y, va);

          pn = this.extrapolate(cond, X, Y, F, va, dx);
          y = parseInt( (this.of_y) ? this.XX(width, pn.y, this.abs_coord) : this.YY(width, pn.y, this.abs_coord) );

          if ((evaluator.eval(this.drawif) > 0) && (descartesJS.rangeOK)) {
            //
            // Line(g[i],width,xa,ya,xa+(int)Math.round(pn.x),y,of_y);
            ctx.lineWidth = width;
            ctx.strokeStyle = stroke.getColor();
            
            ctx.beginPath();
            if (this.of_y) {
              ctx.moveTo(ya, this.space.h-(xa+Math.round(pn.x))+.5);
              ctx.lineTo(y, this.space.h-(xa+Math.round(pn.x))+.5);
            }
            else {
              ctx.moveTo((xa+Math.round(pn.x))+.5, ya);
              ctx.lineTo((xa+Math.round(pn.x))+.5, y);
            }
            ctx.stroke();
          }

          evaluator.setVariable(X, Xr);
        }

        defa = def;
        singa = sing;
        Xr += dx;
        ya = y;
        xa = x++;
      }

      evaluator.setVariable("x", savex);
      evaluator.setVariable("y", savey);
    }

    /**
     * Register a text field in case the equation expression is editable
     */
    registerTextField() {
      const self = this;
      let textField = descartesJS.newHTML("input");
      textField.value = self.expresionString;
      textField.disabled = !(self.editable);

      textField.onkeydown = function(evt) {
        if (evt.keyCode == 13) {
          self.expresion = self.evaluator.parser.parse(this.value);
          self.parseExpression();
          self.parent.update();
        }
      }

      self.parent.editableRegion.textFields.push(textField);
    }
  }

  descartesJS.Equation = Equation;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  const POS_LIMIT = 1000000;
  const lineDesp = 0.5;

  let evaluator;
  let space;
  let tempParam;
  let expr;
  let radianAngle;
  let tmpRot;
  let width;

  class Curve extends descartesJS.Graphic {
    /**
     * A Descartes curve
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the curve
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);

      this.parameter = this.parameter || "t";
      this.parameter_interval = this.parameter_interval || parent.evaluator.parser.parse("[0,1]");
      this.parameter_steps = this.parameter_steps || parent.evaluator.parser.parse("8");
      this.width = this.width || parent.evaluator.parser.parse("1");
      this.fill = this.fill || "";

      // Descartes 2 visible
      this.visible = ((this.parent.version == 2) && (this.visible == undefined)) ? true : this.visible;
      if (this.visible) {
        this.registerTextField();
      }
    }

    /**
     * Update the curve
     */
    update() {
      evaluator = this.evaluator;

      [this.paraInf, this.paraSup] = evaluator.eval(this.parameter_interval)[0];

      this.pSteps = evaluator.eval(this.parameter_steps);
      this.paraSep = (this.pSteps > 0) ? Math.abs(this.paraSup - this.paraInf)/this.pSteps : 0;
    }

    /**
     * Draw the curve
     */
    draw() {
      super.draw(this.fill, this.color);
    }

    /**
     * Draw the trace of the curve
     */
    drawTrace() {
      super.drawTrace(this.fill, this.trace);
    }

    /**
     * Auxiliary function for draw a curve
     * @param {CanvasRenderingContext2D} ctx rendering context on which the curve is drawn
     * @param {String} fill the fill color of the curve
     * @param {String} stroke the stroke color of the curve
     */
    drawAux(ctx, fill, stroke) {
      evaluator = this.evaluator;
      space = this.space;

      width = Math.round( evaluator.eval(this.width) );

      ctx.lineCap = ctx.lineJoin = "round";
      ctx.strokeStyle = stroke.getColor();

      tempParam = evaluator.getVariable(this.parameter);

      ctx.beginPath();

      evaluator.setVariable(this.parameter, this.paraInf);

      expr = evaluator.eval(this.expresion)[0];
      this.X = Math.round( (this.abs_coord) ? expr[0] : space.getAbsoluteX(expr[0]) );
      this.Y = Math.round( (this.abs_coord) ? expr[1] : space.getAbsoluteY(expr[1]) );

      // MACRO //
      // rotate the elements in case the graphic is part of a macro
      if (this.rotateExp) {
        radianAngle = descartesJS.degToRad(evaluator.eval(this.rotateExp));
        tmpRot = this.rotate(expr[0], expr[1], radianAngle);

        this.X = Math.round( (this.abs_coord) ? tmpRot.x : space.getAbsoluteX(tmpRot.x) );
        this.Y = Math.round( (this.abs_coord) ? tmpRot.y : space.getAbsoluteY(tmpRot.y) );
      }
      // MACRO //

      ctx.moveTo(this.X+lineDesp, this.Y+lineDesp);

      for (let i=1; i<=this.pSteps; i++) {
        evaluator.setVariable( this.parameter, (this.paraInf + (i*this.paraSep)) );

        expr = evaluator.eval(this.expresion)[0];
    
        // MACRO //
        // rotate the elements in case the graphic is part of a macro
        if (this.rotateExp) {
          tmpRot = this.rotate(expr[0], expr[1], radianAngle);
          expr[0] = tmpRot.x;
          expr[1] = tmpRot.y;
        }
        // MACRO //

        this.X = Math.round( (this.abs_coord) ? expr[0] : space.getAbsoluteX(expr[0]) );
        this.Y = Math.round( (this.abs_coord) ? expr[1] : space.getAbsoluteY(expr[1]) );

        if ((Math.abs(this.X) < POS_LIMIT) && (Math.abs(this.Y) < POS_LIMIT)) {
          ctx.lineTo(this.X+lineDesp, this.Y+lineDesp);
        }
      }

      if (this.fill) {
        ctx.fillStyle = fill.getColor();
        ctx.fill("evenodd");
      }

      if (width > 0) {
        ctx.lineWidth = width;
        this.dashStyle();
        ctx.stroke();
      }

      // restore the dash style
      ctx.setLineDash([]);

      evaluator.setVariable(this.parameter, tempParam);
    }

    /**
     * Register a text field in case the curve expression is editable
     */
    registerTextField() {
      const self = this;
      let textField = descartesJS.newHTML("input");
      textField.value = self.expresionString;
      textField.disabled = !(self.editable);

      textField.onkeydown = function(evt) {
        if (evt.keyCode == 13) {
          self.expresion = self.evaluator.parser.parse(this.value);
          self.parent.update();
        }
      }

      self.parent.editableRegion.textFields.push(textField);
    }
  }

  descartesJS.Curve = Curve;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let PI2 = Math.PI*2;

  let evaluator;
  let space;
  let tmpRot;
  let coordX;
  let coordY;
  let tmpValue;
  let size;

  class Sequence extends descartesJS.Graphic {
    /**
     * A Descartes sequence
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the sequence
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);

      this.size  = this.size  || parent.evaluator.parser.parse("2");
      this.range = this.range || parent.evaluator.parser.parse("[1, 100]");

      // Descartes 2 visible
      this.visible = ((this.parent.version == 2) && (this.visible == undefined)) ? true : this.visible;
      if (this.visible) {
        this.registerTextField();
      }
    }

    /**
     * Update the sequence
     */
    update() {
      evaluator = this.evaluator;

      [this.X, this.Y] = evaluator.eval(this.expresion)[0];

      // rotate the elements in case the graphic is part of a macro
      if (this.rotateExp) {
        tmpRot = this.rotate(this.X, this.Y, descartesJS.degToRad(evaluator.eval(this.rotateExp)));
        this.X = tmpRot.x;
        this.Y = tmpRot.y;
      }

      [this.rangeInf, this.rangeMax] = evaluator.eval(this.range)[0];
    }

    /**
     * Draw the sequence
     */
    draw() {
      super.draw(this.color, this.color);
    }

    /**
     * Draw the trace of the sequence
     */
    drawTrace() {
      super.drawTrace(this.trace, this.trace);
    }

    /**
     * Auxiliary function for draw a sequence
     * @param {CanvasRenderingContext2D} ctx rendering context on which the sequence is drawn
     * @param {String} fill the fill color of the sequence
     */
    drawAux(ctx, fill) {
      evaluator = this.evaluator;
      space = this.space;

      size = Math.ceil(evaluator.eval(this.size) - 0.4);

      ctx.fillStyle = fill.getColor();

      ctx.beginPath();

      if (this.rangeInf > this.rangeMax) {
        [this.rangeInf, this.rangeMax] = [this.rangeMax, this.rangeInf];
      }

      tmpValue = evaluator.getVariable("n");

      for (let i=this.rangeInf, l=this.rangeMax; i<=l; i++) {
        evaluator.setVariable("n", i);

        [this.X, this.Y] = evaluator.eval(this.expresion)[0];

        coordX = Math.round( (this.abs_coord) ? this.X : space.getAbsoluteX(this.X) );
        coordY = Math.round( (this.abs_coord) ? this.Y : space.getAbsoluteY(this.Y) );

        if (size > 0) {
          ctx.beginPath();
          ctx.arc(coordX, coordY, size, 0, PI2);
          ctx.fill();
        }
      }

      ctx.fill();

      evaluator.setVariable("n", tmpValue);
    }

    /**
     * Register a text field in case the equation expression is editable
     */
    registerTextField() {
      const self = this;

      let textField = descartesJS.newHTML("input");
      textField.value = self.expresionString;
      textField.disabled = !(self.editable);

      textField.onkeydown = function(evt) {
        if (evt.keyCode == 13) {
          self.expresion = self.evaluator.parser.parse(this.value);
          self.parent.update();
        }
      }

      self.parent.editableRegion.textFields.push(textField);
    }
  }

  descartesJS.Sequence = Sequence;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let PI2 = Math.PI*2;

  let evaluator;
  let space;
  let tmpRot;
  let coordX;
  let coordY;
  let size;

  class Point extends descartesJS.Graphic {
    /**
     * A Descartes point
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the point
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);

      this.size = this.size || parent.evaluator.parser.parse("2");

      this.text = new descartesJS.TextObject(this, this.text);
    }

    /**
     * Update the point
     */
    update() {
      evaluator = this.evaluator;

      [this.X, this.Y] = evaluator.eval(this.expresion)[0];

      // rotate the elements in case the graphic is part of a macro
      if (this.rotateExp) {
        tmpRot = this.rotate(this.X, this.Y, descartesJS.degToRad(evaluator.eval(this.rotateExp)));
        this.X = tmpRot.x;
        this.Y = tmpRot.y;
      }
    }

    /**
     * Draw the point
     */
    draw() {
      super.draw(this.color, this.color);
    }

    /**
     * Draw the trace of the point
     */
    drawTrace() {
      super.drawTrace(this.trace, this.trace);
    }

    /**
     * Auxiliary function for draw a point
     * @param {CanvasRenderingContext2D} ctx rendering context on which the point is drawn
     * @param {String} fill the fill color of the point
     */
    drawAux(ctx, fill) {
      space = this.space;

      ctx.fillStyle = fill.getColor();

      coordX = Math.round( (this.abs_coord) ? this.X : space.getAbsoluteX(this.X) );
      coordY = Math.round( (this.abs_coord) ? this.Y : space.getAbsoluteY(this.Y) );

      size = Math.round(this.evaluator.eval(this.size));

      if (size > 0) {
        ctx.beginPath();
        ctx.arc(coordX, coordY, size, 0, PI2);
        ctx.fill()
      }

      // draw the text of the point
      if (this.text.hasContent) {
        this.text.draw(ctx, fill, coordX, coordY);
      }
    }
  }

  descartesJS.Point = Point;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let PI2 = Math.PI*2;

  let evaluator;
  let space;
  let points;
  let radianAngle;
  let size;
  let lineDesp;
  let coordX1;
  let coordY1;
  let coordX2;
  let coordY2;
  let width;

  class Segment extends descartesJS.Graphic {
    /**
     * A Descartes segment
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the segment
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);

      this.width = this.width || parent.evaluator.parser.parse("1");
      this.size  = this.size  || parent.evaluator.parser.parse("2");

      this.text = new descartesJS.TextObject(this, this.text);
    }

    /**
     * Update the segment
     */
    update() {
      evaluator = this.evaluator;

      points = evaluator.eval(this.expresion);
      this.points = [];

      for (let i=0, l=points.length; i<l; i++) {
        this.points[i] = {x: points[i][0], y: points[i][1]};
      }

      // MACRO //
      // rotate the elements in case the graphic is part of a macro
      if (this.rotateExp) {
        radianAngle = descartesJS.degToRad(evaluator.eval(this.rotateExp));

        for (let i=0, l=this.points.length; i<l; i++) {
          this.points[i] = this.rotate(this.points[i].x, this.points[i].y, radianAngle);
        }
      }
      // MACRO //
    }

    /**
     * Draw the segment
     */
    draw() {
      super.draw(this.color, this.color);
    }

    /**
     * Draw the trace of the segment
     */
    drawTrace() {
      super.drawTrace(this.trace, this.trace);
    }

    /**
     * Auxiliary function for draw a segment
     * @param {CanvasRenderingContext2D} ctx rendering context on which the segment is drawn
     * @param {String} fill the fill color of the segment
     * @param {String} stroke the stroke color of the segment
     */
    drawAux(ctx, fill, stroke) {
      evaluator = this.evaluator;
      space = this.space;

      width = Math.round( evaluator.eval(this.width) );

      size = evaluator.eval(this.size);

      ctx.fillStyle = fill.getColor();
      ctx.strokeStyle = stroke.getColor();
      ctx.lineCap = "round";

      lineDesp = ((width%2) == 0) ? 0 : 0.5;

      if (this.abs_coord) {
        coordX1 = Math.round(this.points[0].x);
        coordY1 = Math.round(this.points[0].y);
        coordX2 = Math.round(this.points[1].x);
        coordY2 = Math.round(this.points[1].y);
      }
      else {
        coordX1 = Math.round(space.getAbsoluteX(this.points[0].x));
        coordY1 = Math.round(space.getAbsoluteY(this.points[0].y));
        coordX2 = Math.round(space.getAbsoluteX(this.points[1].x));
        coordY2 = Math.round(space.getAbsoluteY(this.points[1].y));
      }
      coordX1 += lineDesp;
      coordY1 += lineDesp;
      coordX2 += lineDesp;
      coordY2 += lineDesp;

      ctx.beginPath();
      ctx.moveTo(coordX1, coordY1);
      ctx.lineTo(coordX2, coordY2);

      if (width > 0) {
        ctx.lineWidth = width;
        this.dashStyle();
        ctx.stroke();
      }

      if (size > 0) {
        ctx.beginPath();
        ctx.arc(coordX1, coordY1, size, 0, PI2);
        ctx.arc(coordX2, coordY2, size, 0, PI2);
        ctx.fill();
      }

      // restore the dash style
      ctx.setLineDash([]);

      // draw the text of the segment
      if (this.text.hasContent) {
        this.text.draw(
          ctx, 
          stroke, 
          parseInt((coordX1 + coordX2)/2) -3, parseInt((coordY1 + coordY2)/2) +3 // midpoint
        );
      }
    }
  }

  descartesJS.Segment = Segment;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let evaluator;
  let points;
  let radianAngle;
  let space;
  let width1;
  let width2;
  let vlength;
  let coordX;
  let coordY;
  let coordX1;
  let coordY1;
  let spear;

  class Arrow extends descartesJS.Graphic {
    /**
     * A Descartes arrow
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the arrow
    */
   constructor(parent, values) {
      // call the parent constructor
      super(parent, values);
    
      this.width = this.width || parent.evaluator.parser.parse("5");
      this.size  = this.size  || parent.evaluator.parser.parse("2");
      this.spear = this.spear || parent.evaluator.parser.parse("8");
      this.arrow = this.arrow || new descartesJS.Color("ee0022");

      this.text = new descartesJS.TextObject(this, this.text);

      this.V = new descartesJS.Vector2D(0, 0);
      
      this.points = [];
    }

    /**
     * Update the arrow
     */
    update() {
      evaluator = this.evaluator;

      points = evaluator.eval(this.expresion);
      for (let i=0, l=points.length; i<l; i++) {
        this.points[i] = {x: points[i][0], y: points[i][1]};
      }

      // rotate the elements in case the graphic is part of a macro
      if (this.rotateExp) {
        radianAngle = descartesJS.degToRad(evaluator.eval(this.rotateExp));

        for (let i=0, l=this.points.length; i<l; i++) {
          this.points[i] = this.rotate(this.points[i].x, this.points[i].y, radianAngle);
        }
      }
    }

    /**
     * Draw the arrow
     */
    draw() {
      super.draw(this.arrow, this.color);
    }

    /**
     * Draw the trace of the arrow
     */
    drawTrace() {
      super.drawTrace(this.arrow, this.trace);
    }

    /**
     * Auxiliary function for draw an arrow
     * @param {CanvasRenderingContext2D} ctx rendering context on which the arrow is drawn
     * @param {String} fill the fill color of the arrow
     * @param {String} stroke the stroke color of the arrow
     */
    drawAux(ctx, fill, stroke) {
      evaluator = this.evaluator;
      space  = this.space;
      points = this.points;

      width1 = Math.max(0, evaluator.eval(this.width));
      width2 = Math.ceil(width1/2);

      this.V.x = points[1].x - points[0].x;
      this.V.y = points[1].y - points[0].y;
      vlength = this.V.vLength();
      this.angle = Math.atan2(this.V.y, this.V.x)

      ctx.fillStyle = fill.getColor();
      ctx.strokeStyle = stroke.getColor();
      ctx.lineWidth = 2;

      if (this.abs_coord) {
        coordX =  Math.round(points[0].x);
        coordY =  Math.round(points[0].y);
        coordX1 = Math.round(points[1].x);
        coordY1 = Math.round(points[1].y);
      }
      else {
        coordX =  Math.round(space.getAbsoluteX(points[0].x));
        coordY =  Math.round(space.getAbsoluteY(points[0].y));
        coordX1 = Math.round(space.getAbsoluteX(points[1].x));
        coordY1 = Math.round(space.getAbsoluteY(points[1].y));
      }

      spear = Math.max(0, evaluator.eval(this.spear));

      ctx.save();
      ctx.translate(coordX, coordY);

      if (this.abs_coord) {
        ctx.rotate( this.angle );
      }
      else {
        vlength = vlength*space.scale;
        ctx.rotate( -this.angle );
      }

      ctx.beginPath();
      ctx.moveTo(-width2,                          Math.floor(-width2));
      ctx.lineTo(Math.floor(vlength-spear-width1), Math.floor(-width2));
      ctx.lineTo(Math.floor(vlength-2*spear),      Math.floor(-spear-width2));
      ctx.lineTo(Math.floor(vlength),              0);
      ctx.lineTo(Math.floor(vlength-2*spear),      Math.floor(spear+width2));
      ctx.lineTo(Math.floor(vlength-spear-width1), Math.floor(width2));
      ctx.lineTo(-width2,                          Math.floor(width2));
      ctx.closePath();
      ctx.stroke();
      ctx.fill();
      ctx.restore();

      // draw the text of the arrow
      if (this.text.hasContent) {
        this.text.draw(
          ctx, 
          stroke, 
          parseInt((coordX + coordX1)/2) -3, parseInt((coordY + coordY1)/2) +3 // midpoint
        );
      }
    }
  }

  descartesJS.Arrow = Arrow;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let evaluator;
  let space;
  let points;
  let radianAngle;
  let lineDesp;
  let coordX;
  let coordY;
  let width;

  class Polygon extends descartesJS.Graphic {
    /**
     * A Descartes polygon
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the polygon
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);

      this.width = this.width || parent.evaluator.parser.parse("1");
      this.fill = this.fill || "";

      this.points = [];
    }

    /**
     * Update polygon
     */
    update() {
      evaluator = this.evaluator;

      points = evaluator.eval(this.expresion);

      for (let i=0, l=points.length; i<l; i++) {
        this.points[i] = {x: points[i][0], y: points[i][1]};
      }

      // rotate the elements in case the graphic is part of a macro
      if (this.rotateExp) {
        radianAngle = descartesJS.degToRad(evaluator.eval(this.rotateExp));

        for (let i=0, l=this.points.length; i<l; i++) {
          this.points[i] = this.rotate(this.points[i].x, this.points[i].y, radianAngle);
        }
      }
    }

    /**
     * Draw the polygon
     */
    draw() {
      super.draw(this.fill, this.color);
    }

    /**
     * Draw the trace of the polygon
     */
    drawTrace() {
      super.drawTrace(this.trace, this.trace);
    }

    /**
     * Auxiliary function for draw a polygon
     * @param {CanvasRenderingContext2D} ctx rendering context on which the polygon is drawn
     * @param {String} fill the fill color of the polygon
     * @param {String} stroke the stroke color of the polygon
     */
    drawAux(ctx, fill, stroke) {
      evaluator = this.evaluator;
      space = this.space;

      width = Math.round( evaluator.eval(this.width) );

      ctx.strokeStyle = stroke.getColor();
      ctx.lineCap = ctx.lineJoin = "round";

      lineDesp = (width > 0) ? 0.5 : 0;

      coordX = Math.round( (this.abs_coord) ? this.points[0].x : space.getAbsoluteX(this.points[0].x) );
      coordY = Math.round( (this.abs_coord) ? this.points[0].y : space.getAbsoluteY(this.points[0].y) );

      ctx.beginPath();
      ctx.moveTo(coordX+lineDesp, coordY+lineDesp);

      for(let i=1, l=this.points.length; i<l; i++) {
        coordX = Math.round( (this.abs_coord) ? this.points[i].x : space.getAbsoluteX(this.points[i].x) );
        coordY = Math.round( (this.abs_coord) ? this.points[i].y : space.getAbsoluteY(this.points[i].y) );
        
        ctx.lineTo(coordX+lineDesp, coordY+lineDesp);
      }

      // draw the fill
      if (this.fill) {
        ctx.fillStyle = fill.getColor();
        ctx.fill();
      }

      if (width > 0) {
        ctx.lineWidth = width;
        this.dashStyle();
        // draw the stroke
        ctx.stroke();
      }

      // restore the dash style
      ctx.setLineDash([]);
    }
  }

  descartesJS.Polygon = Polygon;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let evaluator;
  let space;
  let tmpRot;
  let lineDesp;
  let expr;
  let x;
  let y;
  let w;
  let h;
  let r;
  let sign;
  let width;

  class Rectangle extends descartesJS.Graphic {
    /**
     * A Descartes Rectangle
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the Rectangle
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);

      this.width = this.width || parent.evaluator.parser.parse("1");
      this.fill = this.fill || "";
      this.border_radius = this.border_radius || parent.evaluator.parser.parse("0");
    }

    /**
     * Update Rectangle
     */
    update() {
      evaluator = this.evaluator;

      expr = evaluator.eval(this.expresion);
      this.X = expr[0][0]; // the first value of the first expression
      this.Y = expr[0][1]; // the second value of the first expression
      this.w = 150;
      this.h = 100;

      // rotate the elements in case the graphic is part of a macro
      if (this.rotateExp) {
        tmpRot = this.rotate(this.X, this.Y, descartesJS.degToRad(evaluator.eval(this.rotateExp)));

        this.X = tmpRot.x;
        this.Y = tmpRot.y;
      }

      // configuration of the form (x,y,ew,eh)
      if (expr[0].length >= 4) {
        this.w = expr[0][2];
        this.h = expr[0][3];
      }

      // configuration of the form (x,y)(ew,eh)
      if ((expr[1]) && (expr[1].length == 2)) {
        this.w = expr[1][0];
        this.h = expr[1][1];
      }

      this.w = Math.max(0, this.w);
      this.h = Math.max(0, this.h);
    }

    /**
     * Draw the Rectangle
     */
    draw() {
      super.draw(this.fill, this.color);
    }

    /**
     * Draw the trace of the Rectangle
     */
    drawTrace() {
      super.drawTrace(this.fill, this.trace, "trace");
    }

    /**
     * Auxiliary function for draw a Rectangle
     * @param {CanvasRenderingContext2D} ctx rendering context on which the Rectangle is drawn
     * @param {String} fill the fill color of the Rectangle
     * @param {String} stroke the stroke color of the Rectangle
     */
    drawAux(ctx, fill, stroke, msg) {
      evaluator = this.evaluator;
      space = this.space;

      width = Math.round( evaluator.eval(this.width) );

      ctx.strokeStyle = stroke.getColor();
      ctx.lineCap  = "round";
      ctx.lineJoin = "miter";

      lineDesp = (width > 0) ? 0.5 : 0;

      x = Math.round( (this.abs_coord) ? this.X : space.getAbsoluteX(this.X) ) +lineDesp;
      y = Math.round( (this.abs_coord) ? this.Y : space.getAbsoluteY(this.Y) ) +lineDesp;
      w = (this.abs_coord) ? this.w :  this.w*space.scale;
      h = (this.abs_coord) ? this.h : -this.h*space.scale;
      r = Math.min( 
        Math.max(0, evaluator.eval(this.border_radius)), 
        Math.abs(w)*0.5,
        Math.abs(h)*0.5 
      );
      sign = (this.abs_coord) ? 1 : -1;

      ctx.beginPath();
      // if the browser supports the roundRect function
      if (ctx.roundRect) {
        ctx.roundRect(x, y, w, h, r); 
      }
      else {
        ctx.moveTo(x + r, y);
        ctx.arcTo(x + w, y,     x + w,     y + sign*r,     r);
        ctx.arcTo(x + w, y + h, x + w - r, y + h,          r);
        ctx.arcTo(x,     y + h, x,         y + h - sign*r, r);
        ctx.arcTo(x,     y,     x + r,     y,              r);
      }
      ctx.closePath();

      // draw the fill
      if (this.fill) {
        ctx.fillStyle = fill.getColor();
        ctx.fill();
      }

      if (width > 0) {
        ctx.lineWidth = width;
        this.dashStyle();
        // draw the stroke
        ctx.stroke();
      }

      // restore the dash style
      ctx.setLineDash([]);
    }
  }
  
  descartesJS.Rectangle = Rectangle;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  const Math_PI_2 = Math.PI/2;
  const Math_2_PI = 2*Math.PI;

  let evaluator;
  let macroAngle;
  let cosTheta;
  let senTheta;
  let u1;
  let u2;
  let v1;
  let v2;
  let w1;
  let w2;
  let angulo1;
  let angulo2;
  let space;
  let coordX;
  let coordY;
  let radius;
  let clockwise;
  let lineWidth;
  let PARENTHESIZED = /^(\(.*\)|\[.*\])$/;

  class Arc extends descartesJS.Graphic {
    /**
     * A Descartes arc
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the arc
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);

      this.width = this.width || parent.evaluator.parser.parse("1");
      this.fill = this.fill || "";
      this.center = this.center || parent.evaluator.parser.parse("(0,0)");
      this.radius = this.radius || parent.evaluator.parser.parse("1");
      this.init = this.init || "0";
      this.end = this.end || "90";

      if (this.init.startsWith("_(")) {
        this.iFlag = true;
        this.init = this.init.slice(1);
      }
      if (this.end.startsWith("_(")) {
        this.eFlag = true;
        this.end = this.end.slice(1);
      }

      this.initExpr = parent.evaluator.parser.parse(this.init);
      this.endExpr  = parent.evaluator.parser.parse(this.end);

      this.text = new descartesJS.TextObject(this, this.text);
    }

    /**
     * Update the arc
     */
    update() {
      evaluator = this.evaluator;

      [this.X, this.Y] = evaluator.eval(this.center)[0];

      macroAngle = 0;

      // MACRO //
      // rotate the elements in case the graphic is part of a macro
      if (this.rotateExp) {
        macroAngle = descartesJS.degToRad(evaluator.eval(this.rotateExp));
        cosTheta = Math.cos(macroAngle);
        senTheta = Math.sin(macroAngle);
      
        [this.X , this.Y] = [this.X*cosTheta - this.Y*senTheta, this.X*senTheta + this.Y*cosTheta];
      }
      // MACRO //

      let initVal = evaluator.eval(this.initExpr);
      let endVal  = evaluator.eval(this.endExpr);

      // if the expression of the initial and final angle are parenthesized expressions
      if ( (PARENTHESIZED).test(this.initExpr.type) && (PARENTHESIZED).test(this.endExpr.type) ) {
        [u1, u2] = initVal[0];
        [v1, v2] = endVal[0];

        // arc expressed with points in the space
        if (!this.vectors) {
          u1 =  u1 - this.X;
          u2 = -u2 + this.Y;
          v1 =  v1 - this.X;
          v2 = -v2 + this.Y;

          if (!this.abs_coord) {
            u2 = -u2;
            v2 = -v2;
          }
        }
        // arc expressed with vectors
        else if (this.abs_coord) {
          u2 = -u2;
          v2 = -v2;
        }

        w1 = 1;
        w2 = 0;

        // find the angles
        angulo1 = (u1 == 0) ? ((u2 < 0) ? 3*Math_PI_2 : Math_PI_2) : Math.acos( (u1*w1)/Math.sqrt(u1*u1+u2*u2) );
        angulo2 = (v1 == 0) ? ((v2 < 0) ? 3*Math_PI_2 : Math_PI_2) : Math.acos( (v1*w1)/Math.sqrt(v1*v1+v2*v2) );
        angulo1 += macroAngle;
        angulo2 += macroAngle;

        // change considering the quadrant for the first angle
        if (
          ( this.abs_coord && (u1 != 0) && (u2 > 0)) ||
          (!this.abs_coord && (u1 != 0) && (u2 < 0))
        ) {
          angulo1 = Math_2_PI-angulo1;
        }

        // change considering the quadrant for the second angle
        if (
          ( this.abs_coord && (v1 != 0) && (v2 > 0)) ||
          (!this.abs_coord && (v1 != 0) && (v2 < 0))
        ) {
          angulo2 = Math_2_PI-angulo2;
        }

        if (this.iFlag) {
          [angulo1, angulo2] = [angulo2, angulo1];
        }
        else {
          // always choose the angles in order from lowest to highest
          [angulo1, angulo2] = [Math.min(angulo1, angulo2), Math.max(angulo1, angulo2)];

          // if the internal angle is greater than PI and the angle is in absolute coordinates OR
          // if the internal angle is less than PI and the angle is in relative coordinates
          if (
            (((angulo2 - angulo1) >  Math.PI) &&  this.abs_coord) ||
            (((angulo2 - angulo1) <= Math.PI) && !this.abs_coord) 
          ) {
            [angulo1, angulo2] = [angulo2, angulo1];
          }
        }

        this.iniAng = angulo1;
        this.endAng = angulo2;

        this.drawPoints = true;
      }
      // arc expressed with angles
      else {
        this.iniAng = descartesJS.degToRad(initVal) +macroAngle;
        this.endAng = descartesJS.degToRad(endVal)  +macroAngle;
        this.drawAngle = true;
      }
    }

    /**
     * Draw the arc
     */
    draw() {
      super.draw(this.fill, this.color);
    }

    /**
     * Draw the trace of the arc
     */
    drawTrace() {
      super.drawTrace(this.fill, this.trace);
    }

    /**
     * Auxiliary function for draw an arc
     * @param {CanvasRenderingContext2D} ctx rendering context on which the arc is drawn
     * @param {String} fill the fill color of the arc
     * @param {String} stroke the stroke color of the arc
     */
    drawAux(ctx, fill, stroke) {
      evaluator = this.evaluator;
      space = this.space;

      radius = Math.max(0, evaluator.eval(this.radius));
      lineWidth = Math.round( evaluator.eval(this.width) );

      ctx.lineCap = "round";
      ctx.strokeStyle = stroke.getColor();

      if (this.abs_coord) {
        coordX = Math.round(this.X);
        coordY = Math.round(this.Y);
      }
      else {
        coordX = Math.round(space.getAbsoluteX(this.X));
        coordY = Math.round(space.getAbsoluteY(this.Y));
        radius = radius*space.scale;
        this.iniAng = -this.iniAng;
        this.endAng = -this.endAng;
      }

      // draw the arc when specified in angles
      if ( (this.drawAngle) && (this.iniAng > this.endAng) ) {
        [this.iniAng, this.endAng] = [this.endAng, this.iniAng];
      }

      if (this.fill) {
        ctx.fillStyle = fill.getColor();
        ctx.beginPath();
        ctx.moveTo(coordX, coordY);
        ctx.arc(coordX, coordY, radius, this.iniAng, this.endAng, clockwise);
        ctx.fill();
      }

      if (lineWidth > 0) {
        ctx.lineWidth = lineWidth;
        ctx.beginPath();
        ctx.arc(coordX, coordY, radius, this.iniAng, this.endAng, clockwise);
        this.dashStyle();
        ctx.stroke();
      }

      // draw the text of the arc
      if (this.text.hasContent) {
        this.text.draw(ctx, this.color, coordX, coordY);
      }
    }
  }

  descartesJS.Arc = Arc;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let evaluator;
  let tmpRot;

  class Text extends descartesJS.Graphic {
    /**
     * A Descartes text
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the text
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);

      this.width = this.width || parent.evaluator.parser.parse("0");
      
      // alignment
      if (!this.align) {
        this.align = "left";
      }
      // anchor
      if (!this.anchor) {
        this.anchor = "top_left"
      };

      this.shadowColor = (this.shadowColor) ? this.shadowColor.getColor() : "transparent";

      this.text = new descartesJS.TextObject(this, this.text);
    }

    /**
     * Update the text
     */
    update() {
      evaluator = this.evaluator;

      [this.X, this.Y] = evaluator.eval(this.expresion)[0];

      // rotate the elements in case the graphic is part of a macro
      if (this.rotateExp) {
        tmpRot = this.rotate(this.X, this.Y, descartesJS.degToRad(evaluator.eval(this.rotateExp)));
        this.X = tmpRot.x;
        this.Y = tmpRot.y;
      }
    }

    /**
     * Draw the text
     */
    draw() {
      super.draw(this.color);
    }

    /**
     * Draw the trace of the text
     */
    drawTrace() {
      super.drawTrace(this.trace);
    }

    /**
     * Auxiliary function for draw a text
     * @param {CanvasRenderingContext2D} ctx rendering context on which the text is drawn
     * @param {String} fill the fill color of the text
     * @param {String} stroke the stroke color of the text
     */
    drawAux(ctx, fill) {
      this.text.draw(
        ctx, 
        fill, 
        parseInt( (this.abs_coord) ? this.X : this.space.getAbsoluteX(this.X) ), 
        parseInt( (this.abs_coord) ? this.Y : this.space.getAbsoluteY(this.Y) ),
      );
    }
  }

  descartesJS.Text = Text;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let evaluator;
  let tmpRot;
  let imgFile;
  let despX;
  let despY;
  let coordX;
  let coordY;
  let rotation;

  let w;
  let h;
  
  class DescartesImage extends descartesJS.Graphic {
    /**
     * A Descartes image
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the image
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);

      this.file = this.file || "";
      this.inirot = this.inirot || parent.evaluator.parser.parse("0");

      this.img = new Image();
      this.scaleX = this.scaleY = 1;
      this.ratio = parent.ratio;

      let children = this.expresion.getChildren();

      this.x_e = children[0];
      this.y_e = children[1];
      
      if (children.length > 2) {
        this.centered = true;

        this.s_x_e = children[2];

        if (children.length > 3) {
          this.s_y_e = children[3];
        }
        else {
          this.s_y_e = children[2];
        }
      }

      // if has a clipping region
      let clip = this.evaluator.eval(this.clip);
      if (clip) {
        this.clip = this.clip.getChildren();
      }

      this.update();
    }

    /**
     * Update the image
     */
    update() {
      evaluator = this.evaluator;

      this.X = evaluator.eval(this.x_e);
      this.Y = evaluator.eval(this.y_e);

      // rotate the elements in case the graphic is part of a macro
      if (this.rotateExp) {
        tmpRot = this.rotate(this.X, this.Y, descartesJS.degToRad(evaluator.eval(this.rotateExp)));
        this.X = tmpRot.x;
        this.Y = tmpRot.y;
      }

      if (this.centered) {
        this.scaleX = evaluator.eval(this.s_x_e);
        this.scaleY = evaluator.eval(this.s_y_e);

        if (this.scaleX == 0) {
          this.scaleX = 0.00001;
        }
        if (this.scaleY == 0) {
          this.scaleY = 0.00001;
        }
      }

      imgFile = evaluator.eval(this.file);

      if ((imgFile) || (imgFile == "")) {
        this.img = this.parent.getImage(imgFile);
        
        if (!this.img.hasUpdate) {
          this.img.hasUpdate = true;
          this.img.addEventListener("load", () => {
            this.space.update(true);
          });
        }
      }
    }

    /**
     * Draw the image
     */
    draw() {
      super.draw();
    }

    /**
     * Draw the trace of the image
     */
    drawTrace() {
      super.drawTrace();
    }

    /**
     * Auxiliary function for draw an image
     * @param {CanvasRenderingContext2D} ctx rendering context on which the image is drawn
     */
    drawAux(ctx) {
      evaluator = this.evaluator;

      if ( (this.img) && (this.img.ready) && (this.img.complete) ) {
        if (!this.clip) {
          w = this.img.width;
          h = this.img.height;

          // if the images is a space image
          if (this.img.canvas) {
            w = Math.round( w/this.img.ratio );
            h = Math.round( h/this.img.ratio );
          }
        }
        else {
          w = evaluator.eval(this.clip[2]);
          h = evaluator.eval(this.clip[3]);
        }

        
        despX = despY = 0;
        if (!this.centered) {
          despX = Math.round(w/2);
          despY = Math.round(h/2);
        }

        coordX = Math.round( (this.abs_coord) ? this.X : this.space.getAbsoluteX(this.X) );
        coordY = Math.round( (this.abs_coord) ? this.Y : this.space.getAbsoluteY(this.Y) );
        rotation = descartesJS.degToRad(-evaluator.eval(this.inirot));

        ctx.save();
        ctx.translate(coordX+despX, coordY+despY);
        ctx.rotate(rotation);

        if (this.opacity) {
          ctx.globalAlpha = evaluator.eval(this.opacity);
        }

        // draw image
        ctx.scale(this.scaleX, this.scaleY);

        if (!this.clip) {
          ctx.drawImage(this.img, -w/2, -h/2, w, h);
        }
        else {
          if (this.img.canvas) {
            ctx.drawImage(this.img, evaluator.eval(this.clip[0])*this.img.ratio, evaluator.eval(this.clip[1])*this.img.ratio, w*this.img.ratio, h*this.img.ratio, -w/2, -h/2, w, h);
          }
          else {
            ctx.drawImage(this.img, evaluator.eval(this.clip[0]), evaluator.eval(this.clip[1]), w, h, -w/2, -h/2, w, h);
          }
        }

        // reset the transformations
        ctx.restore();
      }
    }
  }
  
  descartesJS.Image = DescartesImage;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let x;
  let y;
  let width;
  let height;
  let pixelStack;
  let startColor;
  let imageData;
  let pixelData;
  let colorCtx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  colorCtx.canvas.width = colorCtx.canvas.height = 1;

  class Fill extends descartesJS.Graphic {
    /**
     * A Descartes fill
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the fill
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);
    }

    /**
     * Update the fill
     */
    update() {
      [this.X, this.Y] = this.evaluator.eval(this.expresion)[0];
    }

    /**
     * Draw the fill
     */
    draw() {
      super.draw(this.color, this.color);
    }

    /**
     * Draw the trace of the fill
     */
    drawTrace() {
      super.drawTrace(this.trace, this.trace);
    }

    /**
     * Auxiliary function for draw a fill
     * @param {CanvasRenderingContext2D} ctx rendering context on which the fill is drawn
     * @param {String} fill the fill color of the graphics
     */
    drawAux(ctx, fill) {
      // get the color in a 32bits representation
      fill = colorTo32Bits(fill.getColor());

      width = ctx.canvas.width;
      height = ctx.canvas.height;

      imageData = ctx.getImageData(0, 0, width, height);

      pixelData = new Uint32Array(imageData.data.buffer);

      x = Math.round(this.parent.ratio * ((this.abs_coord) ? this.X : this.space.getAbsoluteX(this.X)));
      y = Math.round(this.parent.ratio * ((this.abs_coord) ? this.Y : this.space.getAbsoluteY(this.Y)));

      // The point is outside the canvas
      if ((x < 0) || (x >= width) || (y < 0) || (y >= height)) {
        return;
      }

      // initial color of the pixel in the position x, y
      startColor = pixelData[y * width + x];

      // if the pixel has the color
      if (fill == startColor) {
        return;
      }

      pixelStack = [x, y];

      while (pixelStack.length > 0) {
        const cy = pixelStack.pop();
        let cx = pixelStack.pop();

        const rowOffset = cy * width;
        let idx = rowOffset + cx;

        // If the pixel has already been modified by another pass, skip it
        if (pixelData[idx] != startColor) {
          continue;
        }

        // Expand to the left
        let left = cx;
        while ((left > 0) && (pixelData[rowOffset + left - 1] == startColor)) {
          left--;
        }

        // Expand to the right
        let right = cx;
        while ((right < width - 1) && (pixelData[rowOffset + right + 1] == startColor)) {
          right++;
        }

        // Paint the solid horizontal line
        for (let i=left; i<=right; i++) {
          pixelData[rowOffset + i] = fill;
        }

        // Explore adjacent lines (above and below) in search of new segments
        checkRow(cy - 1, left, right, width, height, pixelData, startColor, pixelStack);
        checkRow(cy + 1, left, right, width, height, pixelData, startColor, pixelStack);
      }

      // write the pixels in the canvas
      ctx.putImageData(imageData, 0, 0);
    }
  }

  function checkRow(y, xMin, xMax, width, height, pixelData, startColor, pixelStack) {
    if ((y < 0) || (y >= height)) {
      return;
    }

    const offset = y * width;
    let inSpan = false;

    for (let i=xMin; i <= xMax; i++) {
      if (pixelData[offset + i] == startColor) {
        if (!inSpan) {
          pixelStack.push(i, y);
          inSpan = true;
        }
      }
      else {
        inSpan = false;
      }
    }
  }

  /**
   *
   */
  function colorTo32Bits(color) {
    colorCtx.clearRect(0, 0, 1, 1);
    colorCtx.fillStyle = color;
    colorCtx.fillRect(0, 0, 1, 1);
    return new Uint32Array(colorCtx.getImageData(0, 0, 1, 1).data.buffer)[0];
  }

  descartesJS.Fill = Fill;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  const regExpType2D = "-text-image-point-polygon-arc-segment-arrow-macro-curve-equation-sequence-rectangle-fill-";

  class Macro extends descartesJS.BaseMacro {
    /**
     * A Descartes macro (2D)
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the macro
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values, "parseGraphic", regExpType2D);

      this.inirot = this.inirot || parent.evaluator.parser.parse("0");
      this.inipos = this.inipos || parent.evaluator.parser.parse("(0,0)");

      // assign the values to replace the defaults values of the object
      Object.assign(this, values);
    }

    /**
     * Update the macro
     */
    update() {
      [this.iniPosX, this.iniPosY] = this.evaluator.eval(this.inipos)[0];
    }

    /**
     * Auxiliary function for draw a macro
     * @param {CanvasRenderingContext2D} ctx rendering context on which the macro is drawn
     */
    drawAux(ctx) {
      for (let graphics_i of this.graphics) {
        if (graphics_i) {
          ctx.save();

          if (graphics_i.abs_coord) {
            ctx.translate(this.iniPosX, this.iniPosY);
          }
          else {
            ctx.translate(this.iniPosX * this.space.scale, -this.iniPosY * this.space.scale);
          }

          graphics_i.draw();

          ctx.restore();
        }
      }
    }
  }

  descartesJS.Macro = Macro;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  /**
   * 
   */
  class Vec4D {
    /**
     * 
     */
    constructor(x=0, y=0, z=0, w=1) {
      this.D = new Float32Array(4);
      this.set(x, y, z, w);
    }

    /**
     * 
     */
    set(x, y, z, w) {
      this.D[0] = x;
      this.D[1] = y;
      this.D[2] = z;
      this.D[3] = w;
      return this;
    }

    // Getters y setters
    get x() { return this.D[0]; }
    set x(val) { this.D[0] = val; }
    get y() { return this.D[1]; }
    set y(val) { this.D[1] = val; }
    get z() { return this.D[2]; }
    set z(val) { this.D[2] = val; }
    get w() { return this.D[3]; }
    set w(val) { this.D[3] = val; }

    /**
     * 
     */
    norm3D() {
      let x = this.D[0];
      let y = this.D[1];
      let z = this.D[2];
      return Math.sqrt(x * x + y * y + z * z);
    }

    /**
     * 
     */
    normalize3D(out=new Vec4D()) {
      let len = this.norm3D();
      if (len == 0) {
        return out.set(0, 0, 0, this.w);
      }
      let invLen = 1 / len;
      return out.set(
        this.D[0] * invLen,
        this.D[1] * invLen,
        this.D[2] * invLen,
        this.w
      );
    }

    /**
     * 
     */
    dotProduct3D(other) {
      return this.D[0] * other.D[0] + 
             this.D[1] * other.D[1] + 
             this.D[2] * other.D[2];
    }

    /**
     * 
     */
    crossProduct3D(other, out=new Vec4D()) {
      let [x1, y1, z1] = this.D;
      let [x2, y2, z2] = other.D;
      return out.set(
        y1 * z2 - z1 * y2,
        z1 * x2 - x1 * z2,
        x1 * y2 - y1 * x2,
        out.w
      );
    }

    /**
     * 
     */
    scalarProd3D(s, out=new Vec4D()) {
      return out.set(
        this.D[0] * s,
        this.D[1] * s,
        this.D[2] * s,
        this.w
      );
    }

    /**
     * 
     */
    subtract3D(other, out=new Vec4D()) {
      return out.set(
        this.D[0] - other.D[0],
        this.D[1] - other.D[1],
        this.D[2] - other.D[2],
        this.w
      );
    }

    /**
     * 
     */
    add3D(other, out=new Vec4D()) {
      return out.set(
        this.D[0] + other.D[0],
        this.D[1] + other.D[1],
        this.D[2] + other.D[2],
        this.w
      );
    }

    /**
     * 
     */
    equals3D(other, epsilon) {
      return (Math.abs(this.D[0] - other.D[0]) <= epsilon) &&
             (Math.abs(this.D[1] - other.D[1]) <= epsilon) &&
             (Math.abs(this.D[2] - other.D[2]) <= epsilon);
    }

    /**
     * 
     */
    clone() {
      return new Vec4D(this.D[0], this.D[1], this.D[2], this.D[3]);
    }
  }

  class Mat4 {
    /**
     * 
     */
    constructor(
      a00=0, a01=0, a02=0, a03=0,
      a10=0, a11=0, a12=0, a13=0,
      a20=0, a21=0, a22=0, a23=0,
      a30=0, a31=0, a32=0, a33=0
    ) {
      // row-major form
      this.D = new Float32Array(16);
      this.set(
        a00, a01, a02, a03,
        a10, a11, a12, a13,
        a20, a21, a22, a23,
        a30, a31, a32, a33
      );
    }

    /**
     * 
     */
    set(
        a00, a01, a02, a03,
        a10, a11, a12, a13,
        a20, a21, a22, a23,
        a30, a31, a32, a33
    ) {
      let d = this.D;
      // row 0
      d[0] = a00; d[1] = a01; d[2] = a02; d[3] = a03;
      // row 1
      d[4] = a10; d[5] = a11; d[6] = a12; d[7] = a13;
      // row 2
      d[8] = a20; d[9] = a21; d[10] = a22; d[11] = a23;
      // row 3
      d[12] = a30; d[13] = a31; d[14] = a32; d[15] = a33;
      return this;
    }

    /**
     * 
     */
    setIdentity() {
      let d = this.D;
      d[0]=1;  d[1]=0;  d[2]=0;  d[3]=0;
      d[4]=0;  d[5]=1;  d[6]=0;  d[7]=0;
      d[8]=0;  d[9]=0;  d[10]=1; d[11]=0;
      d[12]=0; d[13]=0; d[14]=0; d[15]=1;
      return this;
    }

    /**
     * 
     */
    mulV4(v, out=new Vec4D()) {
      let d = this.D;
      let v_d = v.D;
      let out_d = out.D;

      let x = v_d[0];
      let y = v_d[1];
      let z = v_d[2];
      let w = v_d[3];

      out_d[0] = x * d[0] + y * d[4] + z * d[8]  + w * d[12]; // v.x * a00 + v.y * a10 + v.z * a20 + v.w * a30
      out_d[1] = x * d[1] + y * d[5] + z * d[9]  + w * d[13]; // v.x * a01 + v.y * a11 + v.z * a21 + v.w * a31
      out_d[2] = x * d[2] + y * d[6] + z * d[10] + w * d[14]; // v.x * a02 + v.y * a12 + v.z * a22 + v.w * a32
      out_d[3] = x * d[3] + y * d[7] + z * d[11] + w * d[15]; // v.x * a03 + v.y * a13 + v.z * a23 + v.w * a33

      return out;
    }

    /**
     * 
     */
    translate(v, out=new Mat4().setIdentity()) {
      let d = this.D;
      let o = out.D;

      if (!(v instanceof Vec4D)) {
        v = new Vec4D(v.x, v.y, v.z, v.w);
      }

      let vx = v.D[0];
      let vy = v.D[1];
      let vz = v.D[2];

      // row 0
      o[0]=d[0]; o[1]=d[1]; o[2]=d[2];   o[3]=d[3];
      // row 1
      o[4]=d[4]; o[5]=d[5]; o[6]=d[6];   o[7]=d[7];
      // row 2
      o[8]=d[8]; o[9]=d[9]; o[10]=d[10]; o[11]=d[11];

      // translation
      o[12] = d[0] * vx + d[4] * vy + d[8]  * vz + d[12]; // a00*vx + a10*vy + a20*vz + a30
      o[13] = d[1] * vx + d[5] * vy + d[9]  * vz + d[13]; // a01*vx + a11*vy + a21*vz + a31
      o[14] = d[2] * vx + d[6] * vy + d[10] * vz + d[14]; // a02*vx + a12*vy + a22*vz + a32
      o[15] = d[3] * vx + d[7] * vy + d[11] * vz + d[15]; // a03*vx + a13*vy + a23*vz + a33

      return out;
    }

    /**
     * 
     */
    rotateX(angle, out=new Mat4().setIdentity()) {
      let d = this.D;
      let o = out.D;
      let s = Math.sin(angle);
      let c = Math.cos(angle);

      // row 0 (col 0,1,2,3) copy
      o[0]=d[0]; o[1]=d[1]; o[2]=d[2]; o[3]=d[3];

      // row 1 (col 4,5,6,7)
      o[4] = d[4] * c + d[8]  * s; // a10 * c + a20 * s
      o[5] = d[5] * c + d[9]  * s; // a11 * c + a21 * s
      o[6] = d[6] * c + d[10] * s; // a12 * c + a22 * s
      o[7] = d[7] * c + d[11] * s; // a13 * c + a23 * s

      // row 2 (col 8,9,10,11)
      o[8]  = d[4] * -s + d[8]  * c; // a10 * -s + a20 * c
      o[9]  = d[5] * -s + d[9]  * c; // a11 * -s + a21 * c
      o[10] = d[6] * -s + d[10] * c; // a12 * -s + a22 * c
      o[11] = d[7] * -s + d[11] * c; // a13 * -s + a23 * c

      // Fila 3 (col 12,13,14,15) copy
      o[12]=d[12]; o[13]=d[13]; o[14]=d[14]; o[15]=d[15];

      return out;
    }

    /**
     * 
     */
    rotateY(angle, out=new Mat4().setIdentity()) {
      let d = this.D;
      let o = out.D;
      let s = Math.sin(angle);
      let c = Math.cos(angle);

      // row 0 (col 0,1,2,3)
      o[0] = d[0] * c + d[8]  * -s; // a00 * c + a20 * -s
      o[1] = d[1] * c + d[9]  * -s; // a01 * c + a21 * -s
      o[2] = d[2] * c + d[10] * -s; // a02 * c + a22 * -s
      o[3] = d[3] * c + d[11] * -s; // a03 * c + a23 * -s

      // row 1 (col 4,5,6,7) copy
      o[4]=d[4]; o[5]=d[5]; o[6]=d[6]; o[7]=d[7];

      // row 2 (col 8,9,10,11) 
      o[8]  = d[0] * s + d[8]  * c; // a00 * s + a20 * c
      o[9]  = d[1] * s + d[9]  * c; // a01 * s + a21 * c
      o[10] = d[2] * s + d[10] * c; // a02 * s + a22 * c
      o[11] = d[3] * s + d[11] * c; // a03 * s + a23 * c

      // row 3 (col 12,13,14,15) copy
      o[12]=d[12]; o[13]=d[13]; o[14]=d[14]; o[15]=d[15];

      return out;
    }

    /**
     * 
     */
    rotateZ(angle, out = new Mat4().setIdentity()) {
      let d = this.D;
      let o = out.D;
      let s = Math.sin(angle);
      let c = Math.cos(angle);

      // row 0 (col 0,1,2,3)
      o[0] = d[0] * c + d[4] * s; // a00 * c + a10 * s
      o[1] = d[1] * c + d[5] * s; // a01 * c + a11 * s
      o[2] = d[2] * c + d[6] * s; // a02 * c + a12 * s
      o[3] = d[3] * c + d[7] * s; // a03 * c + a13 * s

      // row 1 (col 4,5,6,7)
      o[4] = d[0] * -s + d[4] * c; // a00 * -s + a10 * c
      o[5] = d[1] * -s + d[5] * c; // a01 * -s + a11 * c
      o[6] = d[2] * -s + d[6] * c; // a02 * -s + a12 * c
      o[7] = d[3] * -s + d[7] * c; // a03 * -s + a13 * c

      // row 2 (col 8,9,10,11) copy
      o[8]=d[8]; o[9]=d[9]; o[10]=d[10]; o[11]=d[11];

      // row 3 (col 12,13,14,15) copy
      o[12]=d[12]; o[13]=d[13]; o[14]=d[14]; o[15]=d[15];

      return out;
    }

    /**
     * 
     */
    clone() {
        let cloned = new Mat4();
        cloned.D.set(this.D);
        return cloned;
    }
  }

  //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  descartesJS.norm3D = function(v) {
    if (!(v instanceof Vec4D)) {
      v = new Vec4D(v.x, v.y, v.z, v.w);
    }
    return v.norm3D();
  }

  descartesJS.normalize3D = function(v) {
    if (!(v instanceof Vec4D)) {
      v = new Vec4D(v.x, v.y, v.z, v.w);
    }
    return v.normalize3D().clone();
  }

  descartesJS.dotProduct3D = function(v1, v2) {
    if (!(v1 instanceof Vec4D)) {
      v1 = new Vec4D(v1.x, v1.y, v1.z, v1.w);
    }
    if (!(v2 instanceof Vec4D)) {
      v2 = new Vec4D(v2.x, v2.y, v2.z, v2.w);
    }

    return v1.dotProduct3D(v2);
  }

  descartesJS.crossProduct3D = function(v1, v2) {
    if (!(v1 instanceof Vec4D)) {
      v1 = new Vec4D(v1.x, v1.y, v1.z, v1.w);
    }
    if (!(v2 instanceof Vec4D)) {
      v2 = new Vec4D(v2.x, v2.y, v2.z, v2.w);
    }

    return v1.crossProduct3D(v2).clone();
  }

  descartesJS.scalarProd3D = function(v, s) {
    if (!(v instanceof Vec4D)) {
      v = new Vec4D(v.x, v.y, v.z, v.w);
    }
    return v.scalarProd3D(s).clone();
  }

  descartesJS.subtract3D = function(v1, v2) {
    if (!(v1 instanceof Vec4D)) {
      v1 = new Vec4D(v1.x, v1.y, v1.z, v1.w);
    }
    if (!(v2 instanceof Vec4D)) {
      v2 = new Vec4D(v2.x, v2.y, v2.z, v2.w);
    }

    return v1.subtract3D(v2).clone();
  }

  descartesJS.add3D = function(v1, v2) {
    if (!(v1 instanceof Vec4D)) {
      v1 = new Vec4D(v1.x, v1.y, v1.z, v1.w);
    }
    if (!(v2 instanceof Vec4D)) {
      v2 = new Vec4D(v2.x, v2.y, v2.z, v2.w);
    }

    return v1.add3D(v2).clone();
  }

  descartesJS.equals3D = function(p1, p2, epsilon) {
    if (!(p1 instanceof Vec4D)) {
      p1 = new Vec4D(p1.x, p1.y, p1.z, p1.w);
    }
    if (!(p2 instanceof Vec4D)) {
      p2 = new Vec4D(p2.x, p2.y, p2.z, p2.w);
    }

    return p1.equals3D(p2, epsilon);
  }
  //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  descartesJS.Vec4D = Vec4D;
  descartesJS.Mat4 = Mat4;
})(descartesJS);
/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  const Math2PI = 2*Math.PI;
  const epsilon = 0.00000001;
  const big_number = Infinity;

  class Primitive3D {
    /**
     * 3D primitive (vertex, face, text, edge)
     */
    constructor(values, space) {
      // assign the values to replace the defaults values of the object
      Object.assign(this, values);

      this.space = space;

      this.projV  = [];
      this.spaceV = [];
      this.newProjV  = [];
      this.newSpaceV = [];

      // assign the corresponding drawing function
      if (this.type == "vertex") {
        this.draw = drawVertex;
      }
      else if (this.type == "face") {
        this.normal = getNormal(this.V[0], this.V[1], this.V[2]);
        this.draw = drawFace;
      }
      else if (this.type == "text") {
        this.draw = drawTextAux;
      }
      else if (this.type == "edge") {
        this.draw = drawEdge;
      }

      // overwrite the computeDepth function if the primitive is a text
      if (this.isText) {
        this.computeDepth = function() {
          this.normal = { x: 0, y: 0, z: 0 };
          this.projV  = this.V;
          this.depth  = this.V[0].z;
          this.avg    = this.V[0];
        }
      }
    }

    /**
     * Compute a transformation to the vertices
     * @param
     */
    computeDepth(space) {
      this.space = space;

      this.avg = { x: 0, y: 0, z: 0 };

      // remove repeated vertices
      this.removeDoubles();

      this.normal    = { x: 0, y: 1, z: 0 };
      this.direction = { x: 1, y: 0, z: 0 };

      // apply the camera rotation
      let l = this.V.length;
      for (let i=0; i<l; i++) {
        this.spaceV[i] = space.rotateVertex(this.V[i]);
        this.avg.x += this.spaceV[i].x;
        this.avg.y += this.spaceV[i].y;
        this.avg.z += this.spaceV[i].z;
      }
      this.avg = descartesJS.scalarProd3D(this.avg, 1/l);
      this.avg_proy = space.project(this.avg);
      this.depth = descartesJS.norm3D(descartesJS.subtract3D(space.eye, this.avg));

      // triangles and faces
      if (this.V.length > 2) {
        this.normal = getNormal(this.spaceV[0], this.spaceV[1], this.spaceV[2]);
      }

      // project and store the vertices in the projVert array
      for (let i=0, l=this.V.length; i<l; i++) {
        this.newSpaceV[i] = this.spaceV[i];
        this.projV[i] = this.newProjV[i] = space.project(this.spaceV[i]);
      }

      // // triangles and faces
      if (this.V.length > 2) {
        this.direction = getNormal(this.projV[0], this.projV[1], this.projV[2]).z;
      }

      //////////////////////////////////////////////////
      this.minDistToEye =  big_number;
      this.maxDistToEye = -big_number;
      this.minX =  big_number;
      this.maxX = -big_number;
      this.minY =  big_number;
      this.maxY = -big_number;

      let d;
      for (let i=0, l=this.V.length; i<l; i++) {
        d = descartesJS.norm3D(descartesJS.subtract3D(this.spaceV[i], space.eye));
        this.minDistToEye = Math.min(this.minDistToEye, d);
        this.maxDistToEye = Math.max(this.maxDistToEye, d);
      }
      for (let i=0, l=this.V.length; i<l; i++) {
        if (this.minX > this.projV[i].x) {
          this.minX = this.projV[i].x;
        }
        if (this.maxX < this.projV[i].x) {
          this.maxX = this.projV[i].x;
        }

        if (this.minY > this.projV[i].y) {
          this.minY = this.projV[i].y;
        }
        if (this.maxY < this.projV[i].y) {
          this.maxY = this.projV[i].y;
        }
      }
    }

    /**
     *
     */
    removeDoubles() {
      if (this.type !== "edge") {
        let tmpVertices = [];

        for (let i=0, l=this.V.length; i<l; i++) {
          if (
            (Math.abs(this.V[i].x - this.V[(i+1)%l].x) > epsilon) ||
            (Math.abs(this.V[i].y - this.V[(i+1)%l].y) > epsilon) ||
            (Math.abs(this.V[i].z - this.V[(i+1)%l].z) > epsilon) ||
            (Math.abs(this.V[i].w - this.V[(i+1)%l].w) > epsilon)
          ) {
            tmpVertices.push(this.V[i]);
          }
        }

        if (tmpVertices.length == 0) {
          tmpVertices.push(this.V[0]);
        }

        this.V = tmpVertices;
      }
    }

    /**
     * 
     */
    drawText(ctx, text, x, y, fill) {
      ctx.textNode = text;

      let offset_dist = this.evaluator.eval(this.offset_dist);
      let offset_angle = -descartesJS.degToRad( this.evaluator.eval(this.offset_angle) );
      x += offset_dist*Math.cos(offset_angle);
      y += offset_dist*Math.sin(offset_angle);
      ctx.textNode.pos = { x:x, y:y };
    
      if (text.hasContent) {
        // update the metrics, the true means that the text isn't draw
        text.draw(ctx, fill, x, y, true);

        // text 
        text.draw(
          ctx,
          fill,
          x - ((this.fromPoint) ? text.textNodes.metrics.w/2 : 0),
          y - ((this.fromPoint) ? text.textNodes.metrics.h/2 : 0)
        );
      }
    }

    /**
     *
     */
    splitFace(p) {
      if (this.intersects(p)) {
        let i1 = null;
        let i2 = null;
        let ix1 = 0;
        let ix2 = 0;
        let oneIsInterior;
        let j1;
        let j2;
        let inter;
        let J;
        let j;
        let P = this.V;
        let pP = p.V;

        for (let i=0, l=pP.length; i<l; i++) {
          inter = this.intersection( pP[i], pP[(i+1)%l] );

          if (inter !== null) {
            if (i1 === null) {
              i1 = inter;
              ix1 = i;
              if (pP.length === 2) {
                i2 = i1;
                break;
              }
            }
            else if (!descartesJS.equals3D(inter, i1, epsilon)) {
              i2 = inter;
              ix2 = i;
              break;
            }
          }
        }

        if ((i1 !== null) && (i2 !== null)) {
          oneIsInterior = this.isInterior(i1) || this.isInterior(i2);
          j1 = null;
          j2 = null;

          if ((!oneIsInterior) && (pP.length >= 3)) {
            for (let j=0, k=P.length; j<k; j++) {
              inter = p.intersection( this.V[j], this.V[(j+1)%k] );

              if (inter !== null) {
                if (j1 === null) {
                  j1 = inter;
                }
                else if (!descartesJS.equals3D(inter, j1, epsilon)) {
                  j2 = inter;
                  break;
                }
              }
            }
          }

          if ( (oneIsInterior) || ((j1 !== null) && (j2 !== null) && (p.isInterior(j1)) && (p.isInterior(j2))) ) {
            let splitted = true;
            let P0 = pP;
            let V = null;
            let v = null;

            if (P0.length === 2) {
              if (descartesJS.equals3D(i1, P0[0], epsilon) || descartesJS.equals3D(i1, P0[1], epsilon)) {
                splitted = false;
              }
              else {
                V = [];
                V[0] = P0[0];
                V[1] = i1;
                v = [];
                v[0] = i1;
                v[1] = P0[1]
              }
            }
            else {
              V = [];
              v = [];
              J=0;
              j=0;

              for (let i=0; i<P0.length; i++) {
                if (i < ix1) {
                  V[J++] = P0[i];
                }
                else if (i == ix1) {
                  V[J++] = P0[i];
                  V[J++] = i1;
                  v[j++] = i1;
                }
                else if (i < ix2) {
                  v[j++] = P0[i];
                }
                else if (i == ix2) {
                  v[j++] = P0[i];
                  v[j++] = i2;
                  V[J++] = i2;
                }
                else {
                  V[J++] = P0[i];
                }
              }
            }

            if (splitted) {
              let fa = [];
              fa[0] = new Primitive3D({
                V: V,
                type: "face",
                frontColor: p.frontColor,
                backColor: p.backColor,
                edges: p.edges,
                model: p.model
                },
                this.space
              );
              fa[0].removeDoubles()
              fa[0].normal = p.normal;

              fa[1] = new Primitive3D({
                V: v,
                type: "face",
                frontColor: p.frontColor,
                backColor: p.backColor,
                edges: p.edges,
                model: p.model
                },
                this.space
              );
              fa[1].removeDoubles()
              fa[1].normal = p.normal;

              if (fa[0].V.length > 2) {
                if (fa[1].V.length > 2) {
                  return fa;
                }
                else {
                  return [fa[0]];
                }
              }
              else {
                if (fa[1].V.length > 2) {
                  return [fa[1]];
                }
                else {
                  return [p];
                }
              }
            }
          }
        }
      }

      return [p];
    }

    /**
     * check if two faces has an intersection
     */
    intersects(p) {
      return this.intersectsPlane(p) && p.intersectsPlane(this);
    }

    /**
     * check if two planes intersects
     */
    intersectsPlane(p) {
      let di;
      let d;
      let d0;
      let P = this.V;
      let pP = p.V;

      if (P.length > 0) {
        d = descartesJS.dotProduct3D(pP[0], p.normal);
        d0 = descartesJS.dotProduct3D(P[0], p.normal);

        if (Math.abs(d-d0) < epsilon) {
          return true;
        }
        for (let i=1, l=P.length; i<l; i++) {
          di = descartesJS.dotProduct3D(P[i], p.normal);

          if ( (Math.abs(d-di) < epsilon) || (di>d && d0<d) || (di<d && d0>d) ) {
            return true;
          }
        }
      }
      return false;
    } 

    /**
     *
     */
    intersection(p1, p2) {
      let P = this.V;

      if (P.length > 0) {
        let p12 = descartesJS.subtract3D(p2, p1);
        let den = descartesJS.dotProduct3D(p12, this.normal);
        if (den !== 0) {
          let t = descartesJS.dotProduct3D( descartesJS.subtract3D(P[0], p1), this.normal ) / den;

          if ((-epsilon < t) && (t < 1+epsilon)) {
            return descartesJS.add3D(p1, descartesJS.scalarProd3D(p12, t));
          }
        }
      }

      return null;
    }

    /**
     *
     */
    isInterior(r) {
      let P = this.V;

      if (P.length > 0) {
        let D = 0;
        let u = descartesJS.subtract3D(P[0], r);

        for (let i=0, l=P.length; i<l; i++) {
          let v = descartesJS.subtract3D(P[(i+1)%l], r);
          let D1 = descartesJS.dotProduct3D( descartesJS.crossProduct3D(u, v), this.normal );

          if (Math.abs(D1) < epsilon) {
            if (descartesJS.dotProduct3D(u, v) < 0) {
              return true;
            }
          }
          else {
            if (((D < 0) && (D1 > 0)) || ((D > 0) && (D1 < 0))) {
              return false;
            }
            u = v;
            D = D1;
          }
        }
      }

      return true;
    }

    /**
     *
     */
    inFrontOf(V, F, epsilon) {
      if (
        (this.minDistToEye >= (F.maxDistToEye - epsilon)) ||
        (this.maxX <= F.minX) || (this.minX >= F.maxX) ||
        (this.maxY <= F.minY) || (this.minY >= F.maxY)
      ) {
        return false;
      }

      let v = null;
      let frontVotes = 0;
      let backVotes = 0;

      for (let state=0; state<3; state++) {
        if (state === 0) {
          v = this.intersections(F);
        }
        else if (state === 1) {
          v = F.verticesContainedIn(this);
        }
        else {
          v = this.verticesContainedIn(F);
        }

        if (v && (v.length > 0)) {
          for (let v_i of v) {
            let ray = this.space.rayFromEye(v_i.x, v_i.y);

            try {
              let t = this.distanceToEyeAlong(ray) - F.distanceToEyeAlong(ray);

              if (t < -epsilon) {
                frontVotes++;
              }
              else if (t > epsilon) {
                backVotes++;
              }
            } catch(e) {}
          }

          if (frontVotes > backVotes) {
            return true;
          }
          if (backVotes > frontVotes) {
            return false;
          }
        }
      }

      return false;
    }

    /**
     *
     */
    intersections(F) {
      let V = [];
      let pi;
      let qi;
      let pj;
      let qj;
      let ip;
      let newIP = new descartesJS.R2();

      let P = this.newSpaceV;
      let FP = F.newSpaceV;
      let pr = this.newProjV;
      let Fpr = F.newProjV;

      for (let i=0, l=P.length; i<l; i++) {
        pi = P[i];
        qi = P[(i + 1) % l];

        for (let j=0, Fl=FP.length; j<Fl; j++) {
          pj = FP[j];
          qj = FP[(j + 1) % Fl];

          if (
            !sameVertex3D(pi, pj) && !sameVertex3D(pi, qj) &&
            !sameVertex3D(qi, pj) && !sameVertex3D(qi, qj)
          ) {
            ip = newIP.intersection(pr[i], pr[(i + 1) % l], Fpr[j], Fpr[(j + 1) % Fl]);
            if (ip != null) {
              V.push(ip);
            }
          }
        }
      }

      return V;
    }

    /**
     *
     */
    distanceToEyeAlong(ray) {
      let den = descartesJS.dotProduct3D(this.normal, ray);

      if (Math.abs(den) > 0.000001) {
        let p0 = this.spaceV[0] || this.avg;
        return descartesJS.dotProduct3D(descartesJS.subtract3D(p0, this.space.eye), this.normal) / den;
      }
      throw new Error("Face is invisible");
    }

    /**
     *
     */
    verticesContainedIn(F) {
      let V = [];
      let P = this.newSpaceV;
      let pr = this.newProjV;

      for (let i=0, l=P.length; i<l; i++) { 
        if (!F.isVertex(P[i]) && F.appearsToContain(pr[i])) {
          V.push(pr[i]);
        }
      }
      return V;
    }

    /**
     *
     */
    appearsToContain(p) {
      let p1, p2;
      let pr = this.newProjV;
      let l = pr.length;
      if (l < 3) {
        return false;
      }

      let sign = 0;
      const eps = 1e-5;

      for (let i=0; i<l; i++) {
        p1 = pr[i];
        p2 = pr[(i + 1) % l];

        let cross = (p2.x - p1.x) * (p.y - p1.y) - (p2.y - p1.y) * (p.x - p1.x);

        if (Math.abs(cross) > eps) {
          let currentSign = (cross > 0) ? 1 : -1;
          if (sign === 0) {
            sign = currentSign;
          }
          else if (sign !== currentSign) {
            return false;
          }
        }
      }
      return true;
    }

    /**
     *
     */
    isVertex(p) {
      let P = this.newSpaceV;
      for (let P_i of P) {
        if (sameVertex3D(p, P_i)) {
          return true;
        }
      }
      return false;
    }
  }

  //////////////////////////////////////////////////////////////////////////////////////////////////////////
  /**
   *
   */
  function drawVertex(ctx) {
    ctx.textNode = null;

    if (parseInt(this.size) !== 0) {
      ctx.lineWidth = 1;
      ctx.fillStyle   = this.backColor;
      ctx.strokeStyle = this.frontColor;

      ctx.beginPath();
      ctx.arc(this.projV[0].x, this.projV[0].y, this.size, 0, Math2PI);
      ctx.fill();
      ctx.stroke();
    }
  }

  /**
   *
   */
  function drawFace(ctx, space) {
    ctx.textNode = null;

    ctx.lineCap = ctx.lineJoin = "round";
    ctx.lineWidth = 0.4;

    // set the path to draw
    ctx.beginPath();
    ctx.moveTo(this.projV[0].x, this.projV[0].y);

    for (let i=1, l=this.projV.length; i<l; i++) {
      ctx.lineTo(this.projV[i].x, this.projV[i].y);
    }

    ctx.closePath();

    // color render
    if (this.model === "color") {
      ctx.fillStyle = (this.direction < 0) ? this.backColor : this.frontColor;
      ctx.strokeStyle = ctx.fillStyle;

      ctx.stroke();
      ctx.fill();
    }
    // light and metal render
    else if ( (this.model === "light") || (this.model === "metal") ) {
      ctx.fillStyle = space.computeColor( ((this.direction < 0) ? this.backColor : this.frontColor), this, (this.model === "metal"));
      ctx.strokeStyle = ctx.fillStyle;

      ctx.stroke();
      ctx.fill();
    }
    // wireframe render
    else if (this.model === "wire") {
      ctx.lineWidth = 1.25;
      ctx.strokeStyle = this.frontColor;
      ctx.stroke();
    }

    // draw the edges
    if ((this.edges) && (this.model !== "wire")) {
      ctx.lineWidth = 1;
      ctx.strokeStyle = this.edges;
      ctx.stroke();
    }
  }

  /**
   *
   */
  function drawTextAux(ctx) {
    ctx.textNode = null;

    // save family variable value
    tempParam = this.evaluator.getVariable(this.family);

    this.evaluator.setVariable(this.family, this.fVal);
    this.fontSize = Math.max( 5, this.evaluator.eval(this.font_size) );
    this.font = `${this.font_style} ${this.fontSize}px ${this.font_family}`;

    const x = (this.projV.length > 0) ? this.projV[0].x : this.V[0].x;
    const y = (this.projV.length > 0) ? this.projV[0].y : this.V[0].y;

    this.drawText(ctx, this.text, x, y, this.frontColor, this.font, "left", "alphabetic", this.decimals, this.fixed, true);

    this.evaluator.setVariable(this.family, tempParam);
  }

  /**
   *
   */
  function drawEdge(ctx) {
    ctx.textNode = null;

    ctx.lineCap = "butt";
    ctx.lineJoin = "round";
    ctx.lineWidth = this.lineWidth;
    ctx.strokeStyle = this.frontColor;

    // set the path to draw
    ctx.beginPath();
    ctx.moveTo(this.projV[0].x, this.projV[0].y);
    ctx.lineTo(this.projV[1].x, this.projV[1].y);

    // set the line dash
    if (this.lineDash === "dot") {
      ctx.setLineDash([ctx.lineWidth, ctx.lineWidth])
    }
    else if (this.lineDash === "dash") {
      ctx.setLineDash([ctx.lineWidth*4, ctx.lineWidth*3])
    }
    else if (this.lineDash === "dash_dot") {
      ctx.setLineDash([ctx.lineWidth*4, ctx.lineWidth*2, ctx.lineWidth, ctx.lineWidth*2])
    }
    else {
      ctx.lineCap = "round";
      ctx.setLineDash([]);
    }

    ctx.stroke();
  }

  /**
   *
   */
  function getNormal(u1, u2, u3) {
    return descartesJS.normalize3D( 
      descartesJS.crossProduct3D(
        descartesJS.subtract3D(u1, u2), 
        descartesJS.subtract3D(u1, u3)
      ) 
    );
  }

  /**
   * 
   */
  function sameVertex3D(a, b, eps=1e-4) {
    return (
      (Math.abs(a.x - b.x) < eps) &&
      (Math.abs(a.y - b.y) < eps) &&
      (Math.abs(a.z - b.z) < eps)
    );
  }

  descartesJS.Primitive3D = Primitive3D;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  const degToRad = descartesJS.degToRad;

  let evaluator;
  let tempParam;
  let tmpExpr;
  let tmpVertex;
  let tmpPrimitives;
  let tmpMatrix;

  class Graphic3D {
    /**
     * Descartes 3D graphics
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the graphic
     */
    constructor(parent, values) {
      this.parent = parent;
      this.evaluator = parent.evaluator;

      let parser = parent.evaluator.parser;

      this.spaceID = "E0";
      this.background = false;
      this.type = "";
      this.color = new descartesJS.Color("eeffaa");
      this.backcolor = new descartesJS.Color("6090a0");
      this.Nu = this.Nv = this.evaluator.parser.parse("7");

      this.drawif = parser.parse("1");
      this.abs_coord = false;

      this.family = "";
      this.family_interval = parser.parse("[0,1]");
      this.family_steps = parser.parse("8");

      this.font = "SansSerif,PLAIN,18";
      this.fixed = true;
      this.text = "";
      this.decimals = parser.parse("2");

      this.inirot      = this.endrot      = "(0,0,0)";
      this.inirotEuler = this.endrotEuler = false;
      this.inipos      = this.endpos      = parser.parse("(0,0,0)");

      this.model = "color";

      // assign the values to replace the defaults values of the object
      Object.assign(this, values);

      if ((this.expresion == undefined) && (this.type !== "macro")) {
        this.expresion = parser.parse("(0,0)");
      }

      // get the space of the graphic
      this.space = this.getSpace();

      // get the canvas
      //this.canvas = (this.background) ? this.space.backCanvas : this.space.canvas;
      this.canvas = this.space.canvas;
      this.ctx = this.canvas.getContext("2d");

      // get a Descartes font
      this.font_str = this.font;
      this.font = descartesJS.convertFont(this.font);
      // get the font size
      this.fontSize = this.font.match(/([\d\.]+)px/);
      this.fontSize = (this.fontSize) ? parseFloat(this.fontSize[1]) : 10;

      this.font_style = descartesJS.getFontStyle(this.font_str.split(",")[1]);

      if ((typeof this.bold == "boolean") || (typeof this.italics == "boolean")) {
        this.font_style = (this.italics ? "Italic " : "") + (this.bold ? "Bold " : "");
      }
      if (!this.font_family) {
        this.font_family = this.font_str.split(",")[0];
      }
      this.font_family = descartesJS.getFontName(this.font_family);
      if (typeof this.font_size == "undefined") {
        this.font_size = parent.evaluator.parser.parse(""+this.fontSize);
      }

      // euler rotations
      if (this.inirot.includes("Euler")) {
        this.inirot = this.inirot.replace("Euler", "");
        this.inirotEuler = true;
      }
      if (this.endrot.includes("Euler")) {
        this.endrot = this.endrot.replace("Euler", "");
        this.endrotEuler = true;
      }

      this.inirot = parser.parse(this.inirot);
      this.endrot = parser.parse(this.endrot);

      // auxiliary matrices
      this.inirotM   = new descartesJS.Mat4();
      this.inirotM_X = new descartesJS.Mat4();
      this.inirotM_Y = new descartesJS.Mat4();
      this.inirotM_Z = new descartesJS.Mat4();
      this.iniposM   = new descartesJS.Mat4();

      this.endrotM   = new descartesJS.Mat4();
      this.endrotM_X = new descartesJS.Mat4();
      this.endrotM_Y = new descartesJS.Mat4();
      this.endrotM_Z = new descartesJS.Mat4();
      this.endposM   = new descartesJS.Mat4();

      tmpMatrix = new descartesJS.Mat4();
    }

    /**
     * Get the space to which the graphic belongs
     * return {Space} return the space to which the graphic belongs
     */
    getSpace() {
      return (this.parent.spaces.find( (element) => {
        // find in the spaces
        return element.id == this.spaceID;
      } )) 
      // if do not find the identifier, return the first space
      || this.parent.spaces[0];
    }

    /**
     * Get the family values of the graphic
     */
    getFamilyValues() {
      evaluator = this.evaluator;
      [this.fInf, this.fSup] = evaluator.eval(this.family_interval)[0];
      this.fSteps = Math.round(evaluator.eval(this.family_steps));
      this.fSep = (this.fSteps > 0) ? (this.fSup - this.fInf)/this.fSteps : 0;
    }

    /**
     *
     */
    buildFamilyPrimitives() {
      evaluator = this.evaluator;

      // update the family values
      this.getFamilyValues();

      // save the last value of the family parameter
      tempParam = evaluator.getVariable(this.family);

      if (this.fSteps >= 0) {
        // build the primitives of the family
        for (let i=0, l=this.fSteps; i<=l; i++) {
          // update the value of the family parameter
          this.fVal = this.fInf + (i*this.fSep);
          evaluator.setVariable(this.family, this.fVal);

          // if the condition to draw is true then update and draw the graphic
          if (evaluator.eval(this.drawif)) {
            this.buildPrimitives();
          }
        }
      }

      evaluator.setVariable(this.family, tempParam);
    }

    /**
     * Update the 3D graphic
     */
    update() {
      this.primitives = [];

      if (this.evaluator.eval(this.drawif)) {
        // build the primitives of a single object
        if (!this.family) {
          this.buildPrimitives();
        }
      }

      // build the primitives of the family
      if (this.family) {
        this.buildFamilyPrimitives();
      }
    }

    /**
     *
     */
    updateMVMatrix() {
      tmpExpr = this.evaluator.eval(this.inirot)[0];
      if (this.inirotEuler) {
        this.inirotM.setIdentity();
        this.inirotM = this.inirotM.rotateZ(degToRad(tmpExpr[0])); //Z
        this.inirotM = this.inirotM.rotateX(degToRad(tmpExpr[1])); //X
        this.inirotM = this.inirotM.rotateZ(degToRad(tmpExpr[2])); //Z
      }
      else {
        tmpMatrix.setIdentity();
        tmpMatrix.rotateX(degToRad(tmpExpr[0]), this.inirotM_X); //X
        tmpMatrix.rotateY(degToRad(tmpExpr[1]), this.inirotM_Y); //Y
        tmpMatrix.rotateZ(degToRad(tmpExpr[2]), this.inirotM_Z); //Z
      }

      tmpExpr = this.evaluator.eval(this.inipos)[0];
      this.iniposM = this.iniposM.setIdentity().translate({ x: tmpExpr[0], y: tmpExpr[1], z: tmpExpr[2] });

      tmpExpr = this.evaluator.eval(this.endrot)[0];
      if (this.endrotEuler) {
        this.endrotM.setIdentity();
        
        this.endrotM = this.endrotM.rotateZ(degToRad(tmpExpr[0])); //Z
        this.endrotM = this.endrotM.rotateX(degToRad(tmpExpr[1])); //X
        this.endrotM = this.endrotM.rotateZ(degToRad(tmpExpr[2])); //Z
      }
      else {
        tmpMatrix.setIdentity();
        tmpMatrix.rotateX(degToRad(tmpExpr[0]), this.endrotM_X); //X
        tmpMatrix.rotateY(degToRad(tmpExpr[1]), this.endrotM_Y); //Y
        tmpMatrix.rotateZ(degToRad(tmpExpr[2]), this.endrotM_Z); //Z
      }

      tmpExpr = this.evaluator.eval(this.endpos)[0];
      this.endposM = this.endposM.setIdentity().translate({ x: tmpExpr[0], y: tmpExpr[1], z: tmpExpr[2] });
    }

    /**
     *
     */
    transformVertex(v) {
      if (this.inirotEuler) {
        tmpVertex = this.inirotM.mulV4(v);
      }
      else {
        tmpVertex = this.inirotM_Z.mulV4(
          this.inirotM_Y.mulV4(
            this.inirotM_X.mulV4(v)
          )
        );
      }

      tmpVertex = this.iniposM.mulV4(tmpVertex);

      if (this.endrotEuler) {
        tmpVertex = this.endrotM.mulV4(tmpVertex);
      }
      else {
        tmpVertex = this.endrotM_Z.mulV4(
          this.endrotM_Y.mulV4(
            this.endrotM_X.mulV4(tmpVertex)
          )
        );
      }

      tmpVertex = this.endposM.mulV4(tmpVertex);

      // make the rotation of the macro
      if (this.macroChildren) {
        tmpVertex = this.applyMacroTransform(tmpVertex);
      }

      // tmpVertex.adjDec();

      return tmpVertex;
    }

    /**
     *
     */
    applyMacroTransform(v) {
      if (this.macro_inirotEuler) {
        tmpVertex = this.macro_inirotM.mulV4(v);
      }
      else {
        tmpVertex = this.macro_inirotM_Z.mulV4(
          this.macro_inirotM_Y.mulV4(
            this.macro_inirotM_X.mulV4(v)
          )
        );
      }

      tmpVertex = this.macro_iniposM.mulV4(tmpVertex);

      if (this.macro_endrotEuler) {
        tmpVertex = this.macro_endrotM.mulV4(tmpVertex);
      }
      else {
        tmpVertex = this.macro_endrotM_Z.mulV4(
          this.macro_endrotM_Y.mulV4(
            this.macro_endrotM_X.mulV4(tmpVertex)
          )
        );
      }

      tmpVertex = this.macro_endposM.mulV4(tmpVertex);

      return tmpVertex;
    }

    /**
     * Parse expression for curve graphic
     */
    parseExpression() {
      let newExpr = [];

      for (let expr_i of this.expresion.split(";")) {
        if (expr_i.trim() !== "") {
          newExpr.push(...splitExpr(expr_i));
        }
      }

      for (let i=0, l=newExpr.length; i<l; i++) {
        newExpr[i] = this.evaluator.parser.parse( newExpr[i], true );
      }

      return newExpr;
    }

    /**
     *
     */
    splitFace(g) {
      for (let primitives_i of this.primitives) {
        tmpPrimitives = [];

        // if the primitive is a face then try to cut the other primitives faces
        if (primitives_i.type == "face") {
          for (let primitives_j of g.primitives) {
            // the primitives of g are divided and added to an array
            if (primitives_j.type == "face") {
              tmpPrimitives.push(...primitives_i.splitFace(primitives_j));
            }
            // if the primitive is not a face, then do not split it
            else {
              tmpPrimitives.push( primitives_j );
            }
          }
          
          g.primitives = tmpPrimitives;
        }
      }
    }
  }

  /**
   * Split a line if has spaces
   */
  function splitExpr(expr) {
    let tmpExprArr = [];
    let statusIgnore = 0;
    let statusEqual = 1;
    let statusId = 2;
    let status = statusIgnore;
    let charAt;
    let lastIndex = expr.length;

    for (let i=expr.length-1; i>-1; i--) {
      charAt = expr.charAt(i)

      if (status == statusIgnore) {
        if (charAt != "=") {
          continue;
        }
        else {
          status = statusEqual;
          continue;
        }
      }

      if (status == statusEqual) {
        if (charAt == " ") {
          continue;
        }
        else if ( (charAt == "<") || (charAt == ">") ) {
          status = statusIgnore;
          continue;
        }
        else {
          status = statusId;
          continue;
        }
      }

      if (status == statusId) {
        if (charAt == " ") {
          tmpExprArr.unshift(expr.slice(i+1, lastIndex));
          lastIndex = i;
          status = statusIgnore;
          continue;
        }
      }
    }

    tmpExprArr.unshift(expr.slice(0, lastIndex));

    return tmpExprArr;
  }

  descartesJS.Graphic3D = Graphic3D;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let evaluator;
  let expr;
  let exprX;
  let exprY;
  let exprZ;
  
  class Point3D extends descartesJS.Graphic3D {
    /**
     * A Descartes 3D point
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the point
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);
    }

    /**
     * Build the primitives corresponding to the point
     */
    buildPrimitives() {
      evaluator = this.evaluator;

      // do not apply the rotations in the model view matrix transformation
      this.updateMVMatrix();

      expr = evaluator.eval(this.expresion)[0];
      exprX = expr[0];
      exprY = expr[1];
      exprZ = expr[2];

      this.primitives.push(
        new descartesJS.Primitive3D( { 
          V: [this.transformVertex( new descartesJS.Vec4D(exprX, exprY, exprZ) )],
          type: "vertex",
          backColor: this.backcolor.getColor(), 
          frontColor: this.color.getColor(), 
          size: evaluator.eval(this.width)
        })
      );

      // add a text primitive only if the text has content
      if (this.text !== "") {
        this.offset_dist  = this.offset_dist || evaluator.parser.parse("10");
        this.offset_angle = this.offset_angle || evaluator.parser.parse("270");

        this.primitives.push(
          new descartesJS.Primitive3D( { 
            V: [this.transformVertex( new descartesJS.Vec4D(exprX, exprY, exprZ) )],
            type: "text",
            fromPoint: true,
            frontColor: this.color.getColor(), 
            font_size:   this.font_size,
            font_style:  this.font_style,
            font_family: this.font_family,
            decimals: evaluator.eval(this.decimals),
            fixed: this.fixed,
            evaluator: evaluator,
            text: new descartesJS.TextObject(this, this.text),
            family: this.family,
            fVal: this.fVal,
            offset_dist: this.offset_dist,
            offset_angle: this.offset_angle
          },
          this.space
        ));
      }
    }
  }

  descartesJS.Point3D = Point3D;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let tempParamU;
  let evaluator;
  let expr;

  class Segment3D extends descartesJS.Graphic3D {
    /**
     * A Descartes 3D segment
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the point
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);

      this.width = this.width || parent.evaluator.parser.parse("1");
    }

    /**
     * Build the primitives corresponding to the segment
     */
    buildPrimitives() {
      evaluator = this.evaluator;

      // do not apply the rotations in the model view matrix transformation
      this.updateMVMatrix();

      tempParamU = evaluator.getVariable("u");
      evaluator.setVariable("u", this.Nu);

      expr = evaluator.eval(this.expresion);

      this.primitives.push(
        new descartesJS.Primitive3D({ 
          V: [ 
            this.transformVertex( new descartesJS.Vec4D(expr[0][0], expr[0][1], expr[0][2]) ),
            this.transformVertex( new descartesJS.Vec4D(expr[1][0], expr[1][1], expr[1][2]) )
          ],
          type: "edge",
          lineDash: this.lineDash,
          frontColor: this.color.getColor(), 
          lineWidth: evaluator.eval(this.width)
        },
       this.space
      ));

      evaluator.setVariable("u", tempParamU);
    }
  }

  descartesJS.Segment3D = Segment3D;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let evaluator;
  let tempParamU;
  let tempParamV;
  let tempParamX;
  let tempParamY;
  let tempParamZ;
  let Nu;
  let Nv;
  let vertices;
  let v;

  class Surface3D extends descartesJS.Graphic3D {
    /**
     * A Descartes 3D surface
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the surface
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);

      this.param = this.param || "t";
      this.parameter_interval = this.parameter_interval || parent.evaluator.parser.parse("[0,1]");
      this.parameter_steps = this.parameter_steps || parent.evaluator.parser.parse("8");

      this.expresion = this.parseExpression();
    }
    
    /**
     * Build the primitives corresponding to the surface
     */
    buildPrimitives() {
      evaluator = this.evaluator;

      this.updateMVMatrix();

      // store the u and v parameter values
      tempParamX = evaluator.getVariable("x");
      tempParamY = evaluator.getVariable("y");
      tempParamZ = evaluator.getVariable("z");
      tempParamU = evaluator.getVariable("u");
      tempParamV = evaluator.getVariable("v");

      evaluator.setVariable("u", 0);
      evaluator.setVariable("v", 0);
      Nu = parseInt(evaluator.eval(this.Nu));
      Nv = parseInt(evaluator.eval(this.Nv));

      // array to store the computed vertices 
      vertices = [];

      for (let ui=0; ui<=Nu; ui++) {
        evaluator.setVariable("u", ui/Nu);

        for (let vi=0; vi<=Nv; vi++) {
          evaluator.setVariable("v", vi/Nv);

          // eval all the sub terms in the expression
          for (let expr of this.expresion) {
            evaluator.eval(expr);
          }

          vertices.push( this.transformVertex(new descartesJS.Vec4D(evaluator.getVariable("x"), evaluator.getVariable("y"), evaluator.getVariable("z"))) );
        }
      }

      let tmpFrontColor = this.color.getColor();
      let tmpBackColor  = this.backcolor.getColor();
      let tmpEdgeColor  = (this.edges) ? this.edges.getColor() : "";

      for (let ui=0; ui<Nu; ui++) {
        for (let vi=0; vi<Nv; vi++) {
          v = [];
          v.push(vertices[vi   + ui*Nv + ui]);      // 0
          v.push(vertices[vi+1 + ui*Nv + ui]);      // 1
          v.push(vertices[vi+2 + (ui+1)*Nv  + ui]); // 2
          v.push(vertices[vi+1 + (ui+1)*Nv  + ui]); // 3

          this.primitives.push(
            new descartesJS.Primitive3D( { 
              V: v,
              type: "face",
              frontColor: tmpFrontColor,
              backColor: tmpBackColor,
              edges: tmpEdgeColor,
              model: this.model
            },
            this.space
          ));
        }
      }

      evaluator.setVariable("x", tempParamX);
      evaluator.setVariable("y", tempParamY);
      evaluator.setVariable("z", tempParamZ);
      evaluator.setVariable("u", tempParamU);
      evaluator.setVariable("v", tempParamV);
    }  
  }

  descartesJS.Surface3D = Surface3D;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let evaluator;
  let expr;
  let tmpFrontColor;

  class Polygon3D extends descartesJS.Graphic3D {
    /**
     * A Descartes 3D polyline
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the polygon
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);

      this.width = this.width || parent.evaluator.parser.parse("1");
    }

    /**
     * Build the primitives corresponding to the polygon
     */
    buildPrimitives() {
      evaluator = this.evaluator;

      // do not apply the rotations in the model view matrix transformation
      this.updateMVMatrix();

      expr = evaluator.eval(this.expresion);

      tmpFrontColor = this.color.getColor();

      for (let i=0, l=expr.length-1; i<l; i++) {
        this.primitives.push(
          new descartesJS.Primitive3D( { 
            V: [ 
              this.transformVertex( new descartesJS.Vec4D(expr[i][0],   expr[i][1],   expr[i][2]) ),
              this.transformVertex( new descartesJS.Vec4D(expr[i+1][0], expr[i+1][1], expr[i+1][2]) )
            ],
            type: "edge",
            frontColor: tmpFrontColor, 
            lineWidth: evaluator.eval(this.width)
          },
          this.space
        ));
      }
    }
  }
  
  descartesJS.Polygon3D = Polygon3D;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let vertices;
  let Nu;
  let tempParamU;
  let tempParamX;
  let tempParamY;
  let tempParamZ;  
  let evaluator;
  
  class Curve3D extends descartesJS.Graphic3D {
    /**
     * A Descartes 3D curve
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the curve
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);

      this.width = this.width || parent.evaluator.parser.parse("1");
      this.expresion = this.parseExpression();
    }
    
    /**
     * Build the primitives corresponding to the curve
     */
    buildPrimitives() {
      evaluator = this.evaluator;

      this.updateMVMatrix();

      // store the x, y, z and u parameter values
      tempParamX = evaluator.getVariable("x");
      tempParamY = evaluator.getVariable("y");
      tempParamZ = evaluator.getVariable("z");
      tempParamU = evaluator.getVariable("u");

      evaluator.setVariable("u", 0);
      Nu = evaluator.eval(this.Nu);

      vertices = [];

      for (let ui=0; ui<=Nu; ui++) {
        evaluator.setVariable("u", ui/Nu);

        // eval all the sub terms in the expression
        for (let exp of this.expresion) {
          evaluator.eval(exp);
        }

        vertices.push( 
          this.transformVertex(
            new descartesJS.Vec4D(
              evaluator.getVariable("x"),
              evaluator.getVariable("y"),
              evaluator.getVariable("z")
            )
          )
        );
      }

      for (let i=0, l=vertices.length-1; i<l; i++) {
        this.primitives.push(
          new descartesJS.Primitive3D( { 
            V: [ vertices[i], vertices[i+1] ],
            type: "edge",
            frontColor: this.color.getColor(), 
            lineWidth: evaluator.eval(this.width)
          },
          this.space )
        );
      }

      if ((this.fill) && (vertices.length > 2)) {
        this.primitives.push( 
          new descartesJS.Primitive3D( { 
            V: vertices,
            type: "face",
            frontColor: this.fill.getColor(), 
            backColor: this.fill.getColor(), 
            edges: "", 
            model: this.model
          },
          this.space )
        );
      }

      // restore the values
      evaluator.setVariable("x", tempParamX);
      evaluator.setVariable("y", tempParamY);
      evaluator.setVariable("z", tempParamZ);
      evaluator.setVariable("u", tempParamU);
    }
  }

  descartesJS.Curve3D = Curve3D;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let evaluator;
  let expr;

  class Triangle3D extends descartesJS.Graphic3D {
    /**
     * A Descartes 3D triangle
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the triangle
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);
    }

    /**
     * Build the primitives corresponding to the triangle
     */
    buildPrimitives() {
      evaluator = this.evaluator;

      this.updateMVMatrix();

      expr = evaluator.eval(this.expresion);

      this.primitives.push(
        new descartesJS.Primitive3D( { 
          V: [ 
            this.transformVertex( new descartesJS.Vec4D(expr[0][0], expr[0][1], expr[0][2]) ),
            this.transformVertex( new descartesJS.Vec4D(expr[2][0], expr[2][1], expr[2][2]) ),
            this.transformVertex( new descartesJS.Vec4D(expr[1][0], expr[1][1], expr[1][2]) )
          ],
          type: "face",
          frontColor: this.color.getColor(),
          backColor: this.backcolor.getColor(),
          edges: (this.edges) ? this.edges.getColor() : "",
          model: this.model
        },
        this.space
      ));
    }
  }

  descartesJS.Triangle3D = Triangle3D;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let vertices;
  let evaluator;
  let expr;

  class Face3D extends descartesJS.Graphic3D {
    /**
     * A Descartes 3D face
     * @ 
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the triangle
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);
    }
    
    /**
     * Build the primitives corresponding to the face
     */
    buildPrimitives() {
      evaluator = this.evaluator;

      this.updateMVMatrix();

      expr = evaluator.eval(this.expresion);

      vertices = [];

      for (let i=expr.length-1; i>=0; i--) {
        vertices.push( 
          this.transformVertex(
            new descartesJS.Vec4D(
              expr[i][0],
              expr[i][1],
              expr[i][2]
            )
          )
        );
      }

      this.primitives.push(
        new descartesJS.Primitive3D( { 
          V: vertices,
          type: "face",
          frontColor: this.color.getColor(), 
          backColor: this.backcolor.getColor(), 
          edges: (this.edges) ? this.edges.getColor() : "", 
          model: this.model
        },
        this.space )
      );
    }
  }
  
  descartesJS.Face3D = Face3D;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let Nu;
  let vertices;
  let w;
  let l;
  let theta;
  let evaluator;

  class Polireg3D extends descartesJS.Graphic3D {
    /**
     * A Descartes 3D regular polygon
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the triangle
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);

      this.width  = this.width  || parent.evaluator.parser.parse("2");
      this.length = this.length || parent.evaluator.parser.parse("2");
    }
    
    /**
     * Build the primitives corresponding to the regular polygon
     */
    buildPrimitives() {
      evaluator = this.evaluator;

      this.updateMVMatrix();

      Nu = evaluator.eval(this.Nu);

      vertices = [this.transformVertex( new descartesJS.Vec4D() )];
      w = evaluator.eval(this.width)/2;
      l = evaluator.eval(this.length)/2;
      theta = (2*Math.PI) / Nu;

      for (let i=0; i<Nu; i++) {
        vertices.push ( this.transformVertex( new descartesJS.Vec4D(w*Math.cos(theta*i), l*Math.sin(theta*i), 0) ) );
      }

      let tmpFrontColor = this.color.getColor();
      let tmpBackColor  = this.backcolor.getColor();
      let tmpEdgeColor  = (this.edges) ? this.edges.getColor() : "";

      for (let i=0; i<Nu; i++) {
        this.primitives.push(
          new descartesJS.Primitive3D( { 
            V: [ 
              vertices[0],
              (i+2 <= Nu) ? vertices[i+2] : vertices[1],
              vertices[i+1]
            ],
            type: "face",
            frontColor: tmpFrontColor,
            backColor:  tmpBackColor,
            edges: tmpEdgeColor,
            model: this.model
          },
          this.space
        ));
      }
    }
  }

  descartesJS.Polireg3D = Polireg3D;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let evaluator;
  let expr;

  class Text3D extends descartesJS.Graphic3D {
    /**
     * A Descartes 3D text
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the triangle
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);    

      this.shadowColor = (this.shadowColor) ? this.shadowColor.getColor() : "transparent";
    }
  
    /**
     * Build the primitives corresponding to the point
     */
    buildPrimitives() {
      evaluator = this.evaluator;

      expr = evaluator.eval(this.expresion)[0];

      this.primitives.push(
        new descartesJS.Primitive3D( { 
          V: [new descartesJS.Vec4D(expr[0], expr[1], 0)],
          type:"text",
          frontColor: this.color.getColor(),
          font_size: this.font_size,
          font_style: this.font_style,
          font_family: this.font_family,
          decimals: evaluator.eval(this.decimals),
          fixed: this.fixed,
          displace: 0,
          isText: true,
          evaluator: evaluator,
          text: new descartesJS.TextObject(this, this.text),
          family: this.family,
          fVal: this.fVal
        },
        this.space
      ));
    }
  }
  
  descartesJS.Text3D = Text3D;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let evaluator;
  let tmpMatrix;
  let tmpExpr;

  const regExpType3D = "-point-segment-polygon-curve-triangle-face-polireg-surface-text-cube-box-tetrahedron-octahedron-sphere-dodecahedron-icosahedron-ellipsoid-cone-cylinder-torus-mesh-macro-";

  const degToRad = descartesJS.degToRad;

  let macros_count = 0;

  class Macro3D extends descartesJS.BaseMacro {
    /**
     * A Descartes macro
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the macro
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values, "parse3DGraphic", regExpType3D);

      this.inirot      = this.inirot      || "(0,0,0)";
      this.inirotEuler = this.inirotEuler || false;
      this.inipos      = this.inipos      || parent.evaluator.parser.parse("(0,0,0)");
      this.endrot      = this.endrot      || "(0,0,0)";
      this.endrotEuler = this.endrotEuler || false;
      this.endpos      = this.endpos      || parent.evaluator.parser.parse("(0,0,0)");
      this.name        = this.name        || `_M_${macros_count++}`;

      // assign the values to replace the defaults values of the object
      Object.assign(this, values);

      // euler rotations
      if (typeof this.inirot == "string" && this.inirot.includes("Euler")) {
        this.inirot = this.inirot.replace("Euler", "");
        this.inirotEuler = true;
      }
      if (typeof this.endrot == "string" && this.endrot.includes("Euler")) {
        this.endrot = this.endrot.replace("Euler", "");
        this.endrotEuler = true;
      }

      this.inirot = this.evaluator.parser.parse(this.inirot);
      this.endrot = this.evaluator.parser.parse(this.endrot);

      // auxiliary matrices
      this.inirotM   = new descartesJS.Mat4();
      this.inirotM_X = new descartesJS.Mat4();
      this.inirotM_Y = new descartesJS.Mat4();
      this.inirotM_Z = new descartesJS.Mat4();
      this.iniposM   = new descartesJS.Mat4();

      this.endrotM   = new descartesJS.Mat4();
      this.endrotM_X = new descartesJS.Mat4();
      this.endrotM_Y = new descartesJS.Mat4();
      this.endrotM_Z = new descartesJS.Mat4();
      this.endposM   = new descartesJS.Mat4();

      tmpMatrix = new descartesJS.Mat4();

      for (let graphics_i of this.graphics) {
        graphics_i.macroChildren = true;
      }
    }

    /**
     * 
     */
    buildFamilyPrimitives() {
      evaluator = this.evaluator;

      // update the family values
      this.getFamilyValues();

      // save the last value of the family parameter
      let tempParam = evaluator.getVariable(this.family);

      if (this.fSteps >= 0) {
        // build the primitives of the family
        for (let i = 0, l = this.fSteps; i <= l; i++) {
          // update the value of the family parameter
          this.fVal = this.fInf + (i * this.fSep);
          evaluator.setVariable(this.family, this.fVal);

          // if the condition to draw is true then update and draw the graphic
          if (evaluator.eval(this.drawif)) {
            this.updateMacro();
          }
        }
      }

      evaluator.setVariable(this.family, tempParam);
    }

    /**
     * Update the macro
     */
    update() {
      this.primitives = [];

      if (this.evaluator.eval(this.drawif)) {
        // build the primitives of a single object
        if (!this.family) {
          this.updateMacro();
        }
      }

      // build the primitives of the family
      if (this.family) {
        this.buildFamilyPrimitives();
      }
    }

    /**
     * 
     */
    updateMacro() {
      this.updateTransformation();

      if (this.inipos) {
        let expr = this.evaluator.eval(this.inipos)[0];
        this.iniPosX = expr[0];
        this.iniPosY = expr[1];
      }

      for (let thisGraphics_i of this.graphics) {
        thisGraphics_i.macro_inirotEuler = this.inirotEuler;
        thisGraphics_i.macro_inirotM     = this.inirotM;
        thisGraphics_i.macro_inirotM_X   = this.inirotM_X;
        thisGraphics_i.macro_inirotM_Y   = this.inirotM_Y;
        thisGraphics_i.macro_inirotM_Z   = this.inirotM_Z;
        thisGraphics_i.macro_iniposM     = this.iniposM;

        thisGraphics_i.macro_endrotEuler = this.endrotEuler;
        thisGraphics_i.macro_endrotM     = this.endrotM;
        thisGraphics_i.macro_endrotM_X   = this.endrotM_X;
        thisGraphics_i.macro_endrotM_Y   = this.endrotM_Y;
        thisGraphics_i.macro_endrotM_Z   = this.endrotM_Z;
        thisGraphics_i.macro_endposM     = this.endposM;

        thisGraphics_i.update();
      }

      // split the primitives if needed
      for (let i=0, l=this.graphics.length; i<l; i++) {
        let currentGraphic = this.graphics[i];

        if ((currentGraphic.split) || (this.split)) {
          for (let j=i+1; j<l; j++) {
            let nextGraphic = this.graphics[j];

            if ((nextGraphic.split) || (this.split)) {
              currentGraphic.splitFace(nextGraphic);
            }
          }
        }

        this.primitives = this.primitives.concat(currentGraphic.primitives || []);
      }
    }

    /**
     *
     */
    updateTransformation() {
      tmpExpr = this.evaluator.eval(this.inirot)[0];
      if (this.inirotEuler) {
        this.inirotM.setIdentity();
        this.inirotM = this.inirotM.rotateZ(degToRad(tmpExpr[0])); //Z
        this.inirotM = this.inirotM.rotateX(degToRad(tmpExpr[1])); //X
        this.inirotM = this.inirotM.rotateZ(degToRad(tmpExpr[2])); //Z
      }
      else {
        tmpMatrix.setIdentity();
        tmpMatrix.rotateX(degToRad(tmpExpr[0]), this.inirotM_X); //X
        tmpMatrix.rotateY(degToRad(tmpExpr[1]), this.inirotM_Y); //Y
        tmpMatrix.rotateZ(degToRad(tmpExpr[2]), this.inirotM_Z); //Z
      }

      tmpExpr = this.evaluator.eval(this.inipos)[0];
      this.iniposM = this.iniposM.setIdentity().translate({
        x: tmpExpr[0],
        y: tmpExpr[1],
        z: tmpExpr[2]
      });

      tmpExpr = this.evaluator.eval(this.endrot)[0];
      if (this.endrotEuler) {
        this.endrotM.setIdentity();
        this.endrotM = this.endrotM.rotateZ(degToRad(tmpExpr[0])); //Z
        this.endrotM = this.endrotM.rotateX(degToRad(tmpExpr[1])); //X
        this.endrotM = this.endrotM.rotateZ(degToRad(tmpExpr[2])); //Z
      } else {
        tmpMatrix.setIdentity();
        tmpMatrix.rotateX(degToRad(tmpExpr[0]), this.endrotM_X); //X
        tmpMatrix.rotateY(degToRad(tmpExpr[1]), this.endrotM_Y); //Y
        tmpMatrix.rotateZ(degToRad(tmpExpr[2]), this.endrotM_Z); //Z
      }

      tmpExpr = this.evaluator.eval(this.endpos)[0];
      this.endposM = this.endposM.setIdentity().translate({
        x: tmpExpr[0],
        y: tmpExpr[1],
        z: tmpExpr[2]
      });
    }

    /**
     * Auxiliary function for draw a macro
     * @param {CanvasRenderingContext2D} ctx rendering context on which the macro is drawn
     */
    drawAux(ctx) { }
  }

  descartesJS.Macro3D = Macro3D;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  const goldenRatio = 1.6180339887;
  const Math2PI = 2*Math.PI;
  const MathSqrt3 = Math.sqrt(3);
  
  let vec4D; // short name for descartesJS.Vec4D class

  let evaluator;
  let v;
  let theta;
  let phi;

  let R;
  let r;

  let width_d_goldenRatio;
  let width_m_goldenRatio;

  let tmpMatrix;

  let currentLine;
  let tempValue;

  /**
   * 
   */
  class OtherGeometry3D extends descartesJS.Graphic3D {
    /**
     * A Descartes 3D face
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the triangle
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);

      this.width  = this.width  || parent.evaluator.parser.parse("2");
      this.height = this.height || parent.evaluator.parser.parse("2");
      this.length = this.length || parent.evaluator.parser.parse("2");
      this.R = this.R || parent.evaluator.parser.parse("2");
      this.r = this.r || parent.evaluator.parser.parse("1");

      vec4D = descartesJS.Vec4D;
    }

    /**
     * Build the primitives corresponding to the face
     */
    buildPrimitives() {
      evaluator = this.evaluator;

      this.updateMVMatrix();

      // construct the vertices
      this.buildGeometry(evaluator.eval(this.width), evaluator.eval(this.height), evaluator.eval(this.length), evaluator.eval(this.Nu), evaluator.eval(this.Nv));

      let tmpFrontColor = this.color.getColor();
      let tmpBackColor  = this.backcolor.getColor();
      let tmpEdgeColor  = (this.edges) ? this.edges.getColor() : "";

      for (let face_i of this.faces) {
        v = [];
        for (let face_i_j of face_i) {
          v.push( this.transformVertex(this.V[face_i_j]) );
        }

        this.primitives.push( 
          new descartesJS.Primitive3D( {
            V: v,
            type: "face",
            frontColor: tmpFrontColor,
            backColor: tmpBackColor,
            edges: tmpEdgeColor,
            model: this.model
          },
          this.space
        ));
      }
    }

    /**
     *
     */
    changeGeometry(width, height, length, Nu, Nv) {
      return (this.oldW  == width) && (this.oldH == height) && (this.oldL == length) && (this.oldNu == Nu) && (this.oldNv == Nv);
    }

    /**
     *
     */
    updateValues(width, height, length, Nu, Nv) {
      this.oldW = width;
      this.oldH = height;
      this.oldL = length;
      this.oldNv = Nv;
      this.oldNu = Nu;
    }
  }


  /**
   * 
   */
  class Box3D extends OtherGeometry3D {
    constructor(parent, values) {
      super(parent, values);

      this.faces = [[2, 3, 1, 0], [1, 5, 4, 0], [5, 7, 6, 4], [6, 7, 3, 2], [4, 6, 2, 0], [3, 7, 5, 1]];
    }
  
    buildGeometry(width, height, length, Nu, Nv) {
      width  = width/2;
      height = height/2;
      length = length/2;
  
      // if the geometry has to change
      if (this.changeGeometry(width, height, length, Nu, Nv)) {
        return;
      }
  
      this.V = [
        new vec4D( width,  length,  height), //0
        new vec4D( width, -length,  height), //1
        new vec4D( width,  length, -height), //2
        new vec4D( width, -length, -height), //3
        new vec4D(-width,  length,  height), //4
        new vec4D(-width, -length,  height), //5
        new vec4D(-width,  length, -height), //6
        new vec4D(-width, -length, -height)  //7
      ];

      this.updateValues(width, height, length, Nu, Nv);
    }
  }


  /**
   * 
   */
  class Cube3D extends Box3D {
    constructor(parent, values) {
      super(parent, values);
    }
  
    buildGeometry(width, height, length, Nu, Nv) {
      height = width/MathSqrt3;
      super.buildGeometry(height, height, height, Nu, Nv);
    }
  }


  /**
   * 
   */
  class Tetrahedron3D extends OtherGeometry3D {
    constructor(parent, values) {
      super(parent, values);

      this.faces = [[1, 3, 2], [0, 1, 2], [0, 2, 3], [0, 3, 1]];
    }
  
    buildGeometry(width, height, length, Nu, Nv) {
      width = width/2;
  
      // if the geometry has to change
      if (this.changeGeometry(width, height, length, Nu, Nv)) {
        return;
      }
      
      let angle = Math2PI/3;
      let c = Math.cos(angle);
      let s = Math.sin(angle);
      let x = width*2*Math.sqrt(2)/3;
      let y = 0;
      let z = -width*1/3;
      let x0 =  x*c + y*s;
      let y0 = -x*s + y*c;
      this.V = [
        new vec4D( 0,   0, width), //0
        new vec4D(x0,  y0,     z), //1
        new vec4D(x0, -y0,     z), //2
        new vec4D( x,   y,     z), //3
      ];

      this.updateValues(width, height, length, Nu, Nv);
    }
  }


  /**
   * 
   */
  class Octahedron3D extends OtherGeometry3D {
    constructor(parent, values) {
      super(parent, values);

      this.faces = [[3, 1, 0], [2, 3, 0], [1, 4, 0], [4, 2, 0], [1, 3, 5], [3, 2, 5], [4, 1, 5], [2, 4, 5]];
    }
  
    buildGeometry(width, height, length, Nu, Nv) {
      width = width/2;
  
      // if the geometry has to change
      if (this.changeGeometry(width, height, length, Nu, Nv)) {
        return;
      }
  
      this.V = [
        new vec4D( 0,          0,  width), //0
        new vec4D( width,      0,      0), //1
        new vec4D(-width,      0,      0), //2
        new vec4D( 0,      width,      0), //3
        new vec4D( 0,     -width,      0), //4
        new vec4D( 0,          0, -width)  //5
      ];
    
      this.updateValues(width, height, length, Nu, Nv);
    }
  }


  /**
   * 
   */
  class Ellipsoid3D extends OtherGeometry3D {
    constructor(parent, values) {
      super(parent, values);
    }
  
    buildGeometry(width, height, length, Nu, Nv) {
      width  = width/2;
      height = height/2;
      length = length/2;
  
      // if the geometry has to change
      if (this.changeGeometry(width, height, length, Nu, Nv)) {
        return;
      }
  
      this.V = [new vec4D(0, 0, height)];
  
      for (let i=1; i<Nu; i++) {
        phi = (i*Math.PI)/Nu;
        for (let j=0; j<Nv; j++) {
          theta = (j*Math2PI)/Nv;

          this.V.push(
            new vec4D(
              width  * Math.sin(phi) * Math.cos(theta),
              length * Math.sin(phi) * Math.sin(theta),
              height * Math.cos(phi)
            )
          );
        }
      }
      this.V.push(new vec4D(0, 0, -height));
  
      this.faces = [];
      // upper part
      for (let i=0; i<Nv; i++) {
        this.faces.push([0, ((i+1)%Nv)+1, (i%Nv)+1]);
      }
  
      // center part
      for (let i=1; i<Nu-1; i++) {
        for (let j=0; j<Nv; j++) {
          this.faces.push([
            j+1 +(i-1)*Nv,
            (j+1)%Nv +1 +(i-1)*Nv,
            (j+1)%Nv +1 +i*Nv,
            j+1 +i*Nv
          ]);
        }
      }
  
      // lower part
      for (let i=0; i<Nv; i++) {
        this.faces.push([this.V.length-1, this.V.length-1-Nv +i, this.V.length-1-Nv +((i+1)%Nv)]);
      }
  
      this.updateValues(width, height, length, Nu, Nv);
    }
  }


  /**
   * 
   */
  class Sphere3D extends Ellipsoid3D {
    constructor(parent, values) {
      super(parent, values);
    }
  
    buildGeometry(width, height, length, Nu, Nv) {
      super.buildGeometry(width, width, width, Nu, Nv);
    }
  }


  /**
   * 
   */
  class Dodecahedron3D extends OtherGeometry3D {
    constructor(parent, values) {
      super(parent, values);

      this.faces = [[0, 16, 2, 10, 8], [12, 1, 17, 16, 0], [8, 4, 14, 12, 0], [2, 16, 17, 3, 13], [13, 15, 6, 10, 2], [6, 18, 4, 8, 10], [3, 17, 1, 9, 11], [13, 3, 11, 7, 15], [1, 12, 14, 5, 9], [11, 9, 5, 19, 7], [5, 14, 4, 18, 19], [6, 15, 7, 19, 18]];
    }
  
    buildGeometry(width, height, length, Nu, Nv) {
      width = width/Math.PI;
  
      // if the geometry has to change
      if (this.changeGeometry(width, height, length, Nu, Nv)) {
        return;
      }
  
      width_d_goldenRatio = width/goldenRatio;
      width_m_goldenRatio = width*goldenRatio;
  
      this.V = [
        new vec4D( width,  width,  width), //0
        new vec4D( width,  width, -width), //1
        new vec4D( width, -width,  width), //2
        new vec4D( width, -width, -width), //3
        new vec4D(-width,  width,  width), //4
        new vec4D(-width,  width, -width), //5
        new vec4D(-width, -width,  width), //6
        new vec4D(-width, -width, -width), //7
  
        new vec4D(0,  width_d_goldenRatio,  width_m_goldenRatio), //8
        new vec4D(0,  width_d_goldenRatio, -width_m_goldenRatio), //9
        new vec4D(0, -width_d_goldenRatio,  width_m_goldenRatio), //10
        new vec4D(0, -width_d_goldenRatio, -width_m_goldenRatio), //11
  
        new vec4D( width_d_goldenRatio,  width_m_goldenRatio, 0), //12
        new vec4D( width_d_goldenRatio, -width_m_goldenRatio, 0), //13
        new vec4D(-width_d_goldenRatio,  width_m_goldenRatio, 0), //14
        new vec4D(-width_d_goldenRatio, -width_m_goldenRatio, 0), //15
  
        new vec4D( width_m_goldenRatio, 0,  width_d_goldenRatio), //16
        new vec4D( width_m_goldenRatio, 0, -width_d_goldenRatio), //17
        new vec4D(-width_m_goldenRatio, 0,  width_d_goldenRatio), //18
        new vec4D(-width_m_goldenRatio, 0, -width_d_goldenRatio)  //19
      ];
  
      tmpMatrix = new descartesJS.Mat4().setIdentity().rotateY(-Math.PI/6);
  
      for (let i=0, l=this.V.length; i<l; i++) {
        this.V[i] = tmpMatrix.mulV4(this.V[i]);
      }
 
      this.updateValues(width, height, length, Nu, Nv);
    }
  }


  /**
   * 
   */
  class Icosahedron3D extends OtherGeometry3D {
    constructor(parent, values) {
      super(parent, values);

      this.faces = [[10, 0, 2], [0, 8, 2], [8, 5, 2], [5, 7, 2], [7, 10, 2],
      [6, 0, 10], [11, 6, 10], [7, 11, 10], [7, 3, 11], [5, 3, 7], [9, 3, 5], [8, 9, 5], [4, 9, 8], [0, 4, 8], [6, 4, 0],
      [11, 3, 1], [6, 11, 1], [4, 6, 1], [9, 4, 1], [3, 9, 1]];
    }
  
    buildGeometry(width, height, length, Nu, Nv) {
      width = width/3.8;
  
      // if the geometry has to change
      if (this.changeGeometry(width, height, length, Nu, Nv)) {
        return;
      }
  
      width_m_goldenRatio = width*goldenRatio;
  
      this.V = [
        new vec4D(0,  width,  width_m_goldenRatio), //0
        new vec4D(0,  width, -width_m_goldenRatio), //1
        new vec4D(0, -width,  width_m_goldenRatio), //2
        new vec4D(0, -width, -width_m_goldenRatio), //3
  
        new vec4D( width,  width_m_goldenRatio, 0), //4
        new vec4D( width, -width_m_goldenRatio, 0), //5
        new vec4D(-width,  width_m_goldenRatio, 0), //6
        new vec4D(-width, -width_m_goldenRatio, 0), //7
  
        new vec4D( width_m_goldenRatio, 0,  width), //8
        new vec4D( width_m_goldenRatio, 0, -width), //9
        new vec4D(-width_m_goldenRatio, 0,  width), //10
        new vec4D(-width_m_goldenRatio, 0, -width)  //11
      ];
    
      tmpMatrix = new descartesJS.Mat4().setIdentity().rotateY(-1.0285);
  
      for (let i=0, l=this.V.length; i<l; i++) {
        this.V[i] = tmpMatrix.mulV4(this.V[i]);
      }
  
      this.updateValues(width, height, length, Nu, Nv);
    }
  }


  /**
   * 
   */
  class Cone3D extends OtherGeometry3D {
    constructor(parent, values) {
      super(parent, values);
    }
  
    buildGeometry(width, height, length, Nu, Nv) {
      width  = width/2;
      height = height/2;
      length = length/2;
  
      // if the geometry has to change
      if (this.changeGeometry(width, height, length, Nu, Nv)) {
        return;
      }
  
      this.V = [];
  
      for (let i=0; i<Nv; i++) {
        for (let j=0; j<Nu; j++) {
          this.V.push(
            new vec4D(
              width  * (Nv-i)/Nv * Math.cos(j*Math2PI/Nu),
              length * (Nv-i)/Nv * Math.sin(j*Math2PI/Nu),
              height -i*2*height/Nv
            )
          );
        }
      }
      this.V.push(new vec4D(0, 0, -height))
  
      this.faces = [];
  
      for (let i=0; i<Nv-1; i++) {
        for (let j=0; j<Nu; j++) {
          this.faces.push([
            j +i*Nu,
            (j+1)%Nu +i*Nu,
            (j+1)%Nu +(i+1)*Nu,
            j +(i+1)*Nu
          ]);
        }
      }
  
      // tip
      for (let i=0; i<Nu; i++) {
        this.faces.push([this.V.length-1, this.V.length-1 -Nu +i, this.V.length-1 -Nu +(i+1)%Nu]);
      }
  
      this.updateValues(width, height, length, Nu, Nv);
    }
  }


  /**
   * 
   */
  class Cylinder3D extends OtherGeometry3D {
    constructor(parent, values) {
      super(parent, values);
    }
  
    buildGeometry(width, height, length, Nu, Nv) {
      width  = width/2;
      height = height/2;
      length = length/2;
  
      // if the geometry has to change
      if (this.changeGeometry(width, height, length, Nu, Nv)) {
        return;
      }
  
      this.V = [];
  
      for (let i=0; i<Nv+1; i++) {
        for (let j=0; j<Nu; j++) {
          this.V.push(
            new vec4D(
              width  * Math.cos(j*Math2PI/Nu),
              length * Math.sin(j*Math2PI/Nu),
              height -i*2*height/Nv
            )
          );
        }
      }
  
      this.faces = [];
  
      for (let i=0; i<Nv; i++) {
        for (let j=0; j<Nu; j++) {
          this.faces.push([
            j +i*Nu,
            (j+1)%Nu +i*Nu,
            (j+1)%Nu +(i+1)*Nu,
            j +(i+1)*Nu
          ]);
        }
      }
  
      this.updateValues(width, height, length, Nu, Nv);
    }
  }


  /**
   * 
   */
  class Torus3D extends OtherGeometry3D {
    constructor(parent, values) {
      super(parent, values);
    }
  
    buildGeometry(width, height, length, Nu, Nv) {
      width  = width/2;
      height = height/2;
      length = length/2;
  
      R = evaluator.eval(this.R);
      r = evaluator.eval(this.r);
  
      // if the geometry has to change
      if (this.changeGeometry(width, height, length, Nu, Nv)) {
        return;
      }
  
      this.V = [];
  
      for (let i=0; i<Nv+1; i++) {
        for (let j=0; j<Nu; j++) {
          this.V.push(
            new vec4D(
              -(R + r * Math.sin(Math2PI*j/Nu)) * Math.sin(Math2PI*i/Nv),
               (R + r * Math.sin(Math2PI*j/Nu)) * Math.cos(Math2PI*i/Nv),
              r * Math.cos(Math2PI*j/Nu)
            )
          );
        }
      }
      this.faces = [];
  
      for (let i=0; i<Nv; i++) {
        for (let j=0; j<Nu; j++) {
          this.faces.push([
            j +i*Nu,
            j +(i+1)*Nu,
            (j+1)%Nu +(i+1)*Nu,
            (j+1)%Nu +i*Nu
          ]);
        }
      }
  
      this.updateValues(width, height, length, Nu, Nv);
    }
  }

  descartesJS.OtherGeometry3D = OtherGeometry3D;
  descartesJS.Cube3D = Cube3D;
  descartesJS.Box3D = Box3D;
  descartesJS.Tetrahedron3D = Tetrahedron3D;
  descartesJS.Octahedron3D = Octahedron3D;
  descartesJS.Sphere3D = Sphere3D;
  descartesJS.Ellipsoid3D = Ellipsoid3D;
  descartesJS.Dodecahedron3D = Dodecahedron3D;
  descartesJS.Icosahedron3D = Icosahedron3D;
  descartesJS.Cone3D = Cone3D;
  descartesJS.Cylinder3D = Cylinder3D;
  descartesJS.Torus3D = Torus3D;

})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let changeX;
  let changeY;
  let changeW;
  let changeH;
  let expr;

  let temporalCompare;
  let resultValue;
  let decimals;
  let indexDot;
  let subS;
  let parent;

  class Control {
    /**
     * Descartes control
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the control
     */
    constructor(parent, values) {
      this.parent = parent;
      this.evaluator = parent.evaluator;
      let parser = this.parser = parent.evaluator.parser;

      this.id = (values.type !== "GraphicControl") ? "C" : "G";

      this.region = "south";

      this.x = this.y = 0;

      this.w = (values.type !== "Video") ? 100 : 350;
      this.h = (values.type !== "Video") ? 23 : 120;

      this.keyboard = false;
      this.kblayout = "1x16";

      if ((values.type !== "GraphicControl") && (values.type !== "Audio") && (values.type !== "Video")) {
        if (values.type !== "TextArea") {
          this.expresion = parser.parse("(0,0,100,23)");
        }
        else {
          this.expresion = parser.parse("(0,0,300,200)");
          this.w = 300;
          this.h = 200;
        }
      }
      else {
        this.expresion = parser.parse("(0,0)");
      }

      this.fixed = this.visible = true;

      this.color = "222222";
      this.colorInt = "cc0022";

      if (values.gui == "Scrollbar") {
        this.colorInt = "182C61";
        this.color = "e0e4e8";
      }
      else if (values.type !== "GraphicControl") {
        this.colorInt = "f0f8ff";
      }

      this.color = new descartesJS.Color(this.color);
      this.colorInt = new descartesJS.Color(this.colorInt);

      // menu
      if (values.gui == "Menu") {
        this.color = new descartesJS.Color("ffffff");
        this.colorInt = new descartesJS.Color("000000");
      }

      this.font_size = parser.parse("0");

      this.type = this.gui = this.bold = this.italics = this.underlined = this.action = this.param = this.tooltip = this.Explanation = this.msg_pos = this.cID = "";

      this.paramFont = this.tooltipFont = this.ExplanationFont = "Monospace 12px";

      this.drawif = this.activeif = parser.parse("1");

      this.valueExpr = parser.parse("0");

      this.decimals = parser.parse("2");

      this.min = parser.parse("-Infinity");
      this.max = parser.parse("Infinity")

      this.incr = parser.parse("0.1");

      this.discrete = this.exponentialif = false;

      this.zIndex = -1;

      // assign the values to replace the defaults values of the object
      Object.assign(this, values);

      // move the video and audio controls to the interior region
      if ((/Video|Audio/).test(this.type)) {
        this.region = "interior";
      }

      // ## Descartes 2 patch ## //
      if (this.name == undefined) {
        this.name = (this.parent.version == 2) ? this.id : "_nada_";
      }
      this.name = ((["_._", "_nada_", "_void_"]).includes(this.name.trim())) ? "" : this.name;

      let expr = this.evaluator.eval(this.expresion)[0];
      this.x = Math.round(expr[0]);
      this.y = Math.round(expr[1]);
      if (expr.length == 4) {
        this.w = Math.round(expr[2]);
        this.h = Math.round(expr[3]);
      }

      this.actionExec = parent.lessonParser.parseAction(this);
    }

    /**
     * Init the control parameters
     */
    init() { }

    /**
     * Update the control
     */
    update() { }

    /**
     * Draw the control
     */
    draw() { }

    /**
     * Get the space container and add the control to it
     * @return {HTMLnode} return the space container associated with the control
     */
    getContainer() {
      let spaces = this.parent.spaces;

      // if the control is in the interior region
      if (this.region == "interior") {
        for (let space_i of spaces) {
          if (space_i.id == this.spaceID) {
            space_i.addCtr(this);
            this.zIndex = space_i.zIndex;
            this.space = space_i;
            return space_i.numCtrContainer;
          }
        }
      }
      // if the control is in the external region
      else if (this.region == "external") {
        this.parent.externalSpace.addCtr(this);
        return this.parent.externalSpace.container;
      }
      // if the control is in the scenario
      else if (this.region == "scenario") {
        // has a cID
        if (this.cID) {
          this.expresion = this.evaluator.parser.parse(`(0,-1000,${this.w},${this.h})`);
          this.parent.stage.stageSpace.addCtr(this);
          this.zIndex = this.parent.stage.stageSpace.zIndex;
          return this.parent.stage.stageSpace.numCtrContainer;
        }
        else {
          return this.parent.externalSpace.container;
        }
      }
      // if the control is in the north, south, east or west region
      else if ((["north", "south", "east", "west"]).includes(this.region)) {
        this.parent[this.region + "Space"].controls.push(this);
        return this.parent[this.region + "Space"].container;
      }

      // if do not find a space with the identifier then return the first space
      spaces[0].addCtr(this);
      this.zIndex = spaces[0].zIndex;
      return spaces[0].numCtrContainer;
    }

    /**
     *
     * @return {HTMLnode} return the space container associated with the control
     */
    addControlContainer(controlContainer) {
      this.getContainer().appendChild(controlContainer);
    }

    /**
     * Update the position and size of the control
     */
    updatePositionAndSize() {
      changeX = changeY = changeW = changeH = false;
      expr = this.evaluator.eval(this.expresion)[0];

      temporalCompare = Math.round(expr[0]);
      changeX = Math.round(this.x) !== temporalCompare;
      this.x = temporalCompare;

      temporalCompare = Math.round(expr[1]);
      changeY = Math.round(this.y) !== temporalCompare;
      this.y = temporalCompare;

      if (expr.length == 4) {
        temporalCompare = Math.round(expr[2]);
        changeW = Math.round(this.w) !== temporalCompare;
        this.w = temporalCompare;

        temporalCompare = Math.round(expr[3]);
        changeH = Math.round(this.h) !== temporalCompare;
        this.h = temporalCompare;
      }

      // if has some change, then init the control and redraw it
      if ((changeW) || (changeH) || (changeX) || (changeY)) {
        this.init(true, true);
        this.draw();
      }
    }

    /**
     * Format the value with the number of decimals, the exponential representation and the decimal symbol
     * @param {String} value that value to format
     * @return {String} return the value with the format applied
     */
    formatValue(value) {
      parent = this.parent;
      resultValue = ""+value;
      decimals = this.evaluator.eval(this.decimals);

      indexDot = resultValue.indexOf(".");
      if ( indexDot != -1 ) {
        subS = resultValue.slice(indexDot+1);

        if (subS.length > decimals) {
          resultValue = parseFloat(resultValue).toFixed(decimals);
        }
      }

      if (this.fixed) {
        // ## patch for Descartes 2 ##
        // in a different version than 2, then fixed stays as it should
        // if the version is 2 but do not use exponential notation
        if (
          (parent.version !== 2) ||
          ((parent.version == 2) && (!this.exponentialif))
        ) {
          resultValue = parseFloat(value).toFixed(decimals);
        }
      }

      // if the value is zero then do not show the E in the exponential notation
      if ((this.exponentialif) && (parseFloat(resultValue) != 0)) {
        // ## patch for Descartes 2 ##
        // in the version 2 do not show the decimals
        resultValue = parseFloat(resultValue).toExponential(((this.fixed) && (parent.version != 2)) ? decimals : undefined);
        resultValue = resultValue.toUpperCase().replace("+", "");
      }

      return resultValue.replace(".", parent.decimal_symbol);
    }

    /**
     *
     */
    updateAndExecAction() {
      parent = this.parent;

      // update the controls
      parent.updateControls();

      // if the action is init, release the click
      if (this.action == "init") {
        this.click = false;
      }
      // execute the action
      this.actionExec.execute();

      // update again the controls
      parent.updateControls();

      // if the action is animate then do not update the scene
      if (this.action !== "animate") {
        // update the scene
        parent.update();
      }

      // update again the controls
      parent.updateControls();
    }
  }

  descartesJS.Control = Control;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  const HORIZONTAL = "h";
  const VERTICAL = "v";

  let evaluator;
  let expr;
  let fieldValue;
  let resultValue;
  let incr;
  let newValue;
  let int_color;

  /**
   * Base class for Scrollbar and Slider controls
   */
  class ScrollbarSliderBase extends descartesJS.Control {
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);

      this.label_color = this.label_color || new descartesJS.Color("e0e4e8", parent.evaluator);
      this.label_text_color = this.label_text_color || new descartesJS.Color("000000", parent.evaluator);

      this.orientation = (this.w >= this.h) ? HORIZONTAL : VERTICAL;
      this.ratio = parent.ratio;

      // common HTML elements, container, label, textfield and cover (for keyboard)
      this.container = descartesJS.newHTML("div", {
        id: this.id
      });
      this.field = descartesJS.newHTML("input", {
        type: "text",
      });
      this.label = descartesJS.newHTML("canvas", { });
      this.label_ctx = this.label.getContext("2d");
      this.cover = descartesJS.newHTML("div", { class: "TextfieldCover" });

      // create and add specific elements from the child classes
      this._addInteractiveElements();

      // add the elements to the container
      this.container.appendChild(this.label);
      this.container.appendChild(this.field);

      if ((this.keyboard) && (this.visible)) {
        this.container.appendChild(this.cover);
      }

      this.addControlContainer(this.container);

      // register the mouse and touch events
      this.addEvents();
    }

    /**
     * Init the base clase
     */
    init() {
      evaluator = this.evaluator;

      // validate the initial value
      this.value = this.validateValue(evaluator.eval(this.valueExpr));

      // format the output value
      fieldValue = this.formatValue(this.value);

      expr = this.evaluator.eval(this.expresion)[0];
      this.x = expr[0];
      this.y = expr[1];
      if (expr.length == 4) {
        this.w = expr[2];
        this.h = expr[3];
      }
      this.orientation = (this.w >= this.h) ? HORIZONTAL : VERTICAL;

      // init the layout configuration
      this.initializeLayout(fieldValue);

      // change the value if really need a change
      this.updateControlPosition();
      this.prePos = this.pos;

      // register the control value
      evaluator.setVariable(this.id, this.value);
    }

    /**
     * Init the common elements configuration
     */
    initializeLayout(fieldValue) {
      evaluator = this.evaluator;

      let defaultHeight = (this.orientation == VERTICAL) ? parseInt(19 + (5 * (this.h - 100)) / 100) : this.h;

      // find the font size of the text field
      this.fieldFontSize = (evaluator.eval(this.font_size) > 0) ? evaluator.eval(this.font_size) : ((this.orientation == VERTICAL) ? (defaultHeight - parseInt(this.h / 20) - 1) : descartesJS.getFieldFontSize(defaultHeight));

      this.text_object = new descartesJS.TextObject({
        parent: {
          decimal_symbol: this.parent.decimal_symbol
        },
        evaluator: this.evaluator,
        decimals: this.decimals,
        fixed: false,
        align: "left",
        anchor: "center_center",
        width: this.parser.parse("0"),
        font_size: this.parser.parse("" + this.fieldFontSize),
        font_family: this.font_family,
        italics: this.italics,
        bold: this.bold,
      }, this.name);
      let txt_width = this.text_object.getTextMetrics(this.label_ctx).w

      let fieldValueSize = descartesJS.getTextWidth(fieldValue + "_", this.fieldFontSize + "px " + descartesJS.sansserif_font);

      this.labelHeight = (txt_width == 0) ? 0 : defaultHeight;
      this.fieldHeight = (this.visible == "") ? 0 : defaultHeight;

      // VERTICAL
      if (this.orientation == VERTICAL) {
        let spaceH = this.parent.getSpaceById(this.spaceID).h;

        this.canvasWidth = this.w;
        this.canvasHeight = this.h - this.labelHeight - this.fieldHeight;

        if (this.canvasHeight + this.y - spaceH >= 18) {
          this.canvasHeight = spaceH;
        }

        let TFy = this.fieldHeight + this.canvasHeight;
        this.canvasX = 0;
        this.canvasY = this.fieldHeight;
        this.labelWidth = this.w;
        this.labelY = TFy;
        this.fieldWidth = this.w;
        this.fieldX = 0;
      }
      // HORIZONTAL
      else {
        let minsbw = 58;

        // get the width of all elements
        this.labelWidth = txt_width + parseInt(this.fieldFontSize);
        let minTFWidth = fieldValueSize;
        this.fieldWidth = minTFWidth;

        if (txt_width == 0) {
          this.labelWidth = 0;
        }
        if (!this.visible) {
          this.fieldWidth = 0;
        }

        let sbw = this.w - this.fieldWidth - this.labelWidth;
        while ((sbw < minsbw) && (this.labelWidth > 0)) {
          this.labelWidth--;
          sbw++;
        }
        while ((sbw < minsbw) && (this.fieldWidth > 0)) {
          this.fieldWidth--;
          sbw++;
        }
        
        let TFx = this.labelWidth + sbw;
        this.fieldWidth = this.w - TFx;
        this.canvasWidth = sbw;
        this.canvasHeight = this.h;
        this.canvasX = this.labelWidth;
        this.canvasY = 0;
        this.fieldX = this.canvasWidth + this.labelWidth;
        this.labelHeight = this.h;
        this.labelY = 0;
      }

      // apply styles to the common elements
      this.container.setAttribute("style", `width:${this.w}px;height:${this.h}px;left:${this.x}px;top:${this.y}px;z-index:${this.zIndex};`);
      
      this.field.setAttribute("style", `font-size:${this.fieldFontSize}px;width:${this.fieldWidth}px;height:${this.fieldHeight}px;left:${this.fieldX}px;top:0;`);
      
      this.cover.setAttribute("style", `width:${this.fieldWidth}px;height:${this.fieldHeight}px;left:${this.fieldX}px;top:0;`);
      if (this.fieldHeight == 0) this.field.style.display = "none";

      this.label.setAttribute("style", `font-size:${this.fieldFontSize}px;width:${this.labelWidth}px;height:${this.labelHeight}px;line-height:${this.labelHeight}px;left:0;top:${this.labelY}px;background-color:${this.label_color.getColor()};color:${this.label_text_color.getColor()};`);
      
      this.label.width = this.labelWidth * this.ratio;
      this.label.height = this.labelHeight * this.ratio;
      this.field.id = this.id + "field";
    }

    /**
     * Update the control state
     */
    update() {
      evaluator = this.evaluator;

      // check if the control is active and visible
      this.activeIfValue = (evaluator.eval(this.activeif) > 0);
      this.drawIfValue = (evaluator.eval(this.drawif) > 0);

      // enable or disable the control
      this.field.disabled = !this.activeIfValue;

      // hide or show the slider control
      if (this.drawIfValue) {
        this.container.style.display = "block";
        this.draw();
      }
      else {
        this.container.style.display = "none";
        return;
      }

      // update the position and size
      this.updatePositionAndSize();

      // update the value of the slider
      let tmpValue = this.validateValue(evaluator.getVariable(this.id));
      if ((tmpValue != this.value) && !((Math.abs(tmpValue - this.value) > 0) && (Math.abs(tmpValue - this.value) < 0.000000001))) {
        this.value = tmpValue;
        this.updateControlPosition();
        this.prePos = this.pos;
      }
      this.value = tmpValue;
      this.field.value = this.formatValue(this.value);

      // register the control value
      evaluator.setVariable(this.id, this.value);

      this.label_ctx.setTransform(this.ratio, 0, 0, this.ratio, 0, 0);

      this.label_ctx.clearRect(0, 0, this.label.width, this.label.height);

      int_color = this.label_color.getColor();
      if (int_color && (/CanvasGradient|CanvasPattern/).test(int_color.constructor.name)) {
        this.label_ctx.fillStyle = int_color;
        this.label_ctx.fillRect(0, 0, this.label_ctx.canvas.width, this.label_ctx.canvas.height);
      }

      if (this.text_object.getTextMetrics(this.label_ctx).w > this.label.width / this.ratio) {
        this.text_object.anchor = "center_left";
        this.text_object.draw(this.label_ctx, this.label_text_color.getColor(), 5, this.label.height / this.ratio / 2);
      }
      else {
        this.text_object.anchor = "center_center";
        this.text_object.draw(this.label_ctx, this.label_text_color.getColor(), this.label.width / this.ratio / 2, this.label.height / this.ratio / 2);
      }
      this.label_ctx.setTransform(1, 0, 0, 1, 0, 0);
    }

    /**
     * Validate if the value is the range [min, max]
     * @param {String} value the value to validate
     * @return {Number} return the value like a number,
     *                         is greater than the upper limit then return the upper limit
     *                         is less than the lower limit then return the lower limit
     */
    validateValue(value) {
      evaluator = this.evaluator;
      resultValue = parseFloat((""+value).replace(this.parent.decimal_symbol, "."));

      // if the value is a string that do not represent a number, parseFloat return NaN
      if (isNaN(resultValue)) {
        resultValue = 0;
      }

      // if is less than the lower limit
      this.minimo = evaluator.eval(this.min);
      if (resultValue < this.minimo) {
        this.value = null;
        resultValue = this.minimo;
      }

      // if si greater than the upper limit
      this.maximo = evaluator.eval(this.max);
      if (resultValue > this.maximo) {
        this.value = null;
        resultValue = this.maximo;
      }

      incr = this.incr;
      if (incr != 0) {
        resultValue = Math.round(resultValue/incr)*incr;
      }
      
      if (this.fixed) {
        resultValue = parseFloat(parseFloat(resultValue).toFixed(evaluator.eval(this.decimals)));
      }

      return resultValue;
    }

    /**
     * change the control value and update the scene
     */
    changeValue(value) {
      if (this.activeIfValue) {
        newValue = this.validateValue(value);

        // change the value if really need a change
        if (newValue != this.value) {
          this.value = newValue;
          this.field.value = this.formatValue(newValue);

          this.updateControlPosition();

          this.prePos = this.pos;

          // register the control value
          this.evaluator.setVariable(this.id, this.value);
        }

        this.updateAndExecAction();
      }
    }

    /**
     * Register the mouse and touch events
     */
    addEvents() {
      this.field.addEventListener("keydown", (evt) => {
        if (evt.keyCode == 13) {
          this.changeValue(this.field.value);
        }
      });

      this.field.addEventListener("blur", () => {
        if (this.drawIfValue) {
          this.changeValue(this.field.value, true);
        }
      });

      this.cover.addEventListener("click", () => {
        if (this.activeIfValue) {
          let pos = this.evaluator.eval(this.kbexp);

          this.parent.keyboard.show(
            this,
            this.kblayout,
            pos[0][0] || 0,
            pos[0][1] || 0,
            this.id,
            this.field,
            this.onlyText
          );
        }
      });

      // subclasses will add his event
      this._addEvents();
    }

    // abstract methods to implement
    _addInteractiveElements() {}
    _addEvents() {}
    draw() {}
    updateControlPosition() {}
  }

  descartesJS.ScrollbarSliderBase = ScrollbarSliderBase;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let gifPattern = /[\w\.\-//]*(\.gif)/gi;
  let canvasGradientPattern = /CanvasGradient|CanvasPattern/;

  class Button extends descartesJS.Control {
    /**
     * Descartes button control
     * @param {DescartesApp} parent The Descartes application.
     * @param {Object} values The values of the button control.
     */
    constructor(parent, values) {
      super(parent, values);

      this.isPointerDown = this.isPointerOver = false;
      this.ratio = parent.ratio;
      this.flat  = values.flat || false;
      this.text_align  = (values.text_align  || "center_center").split("_");
      this.image_align = (values.image_align || "center_center").split("_");
      this.font_family = descartesJS.getFontName(values.font_family || "arial");

      // parses the image source to handle special formats like expressions or color strings
      let imageSrc = (values.imageSrc || "").trim();

      // for old scenes, the style can be in the image parameter
      if ((imageSrc).startsWith("_STYLE_")) {
        this.extra_style = imageSrc.slice(8);
        imageSrc = "vacio.gif";
      }

      // color expression of the form _COLORES_ffffff_000000_P_22 specified in the image field
      // the first color is the background color
      // the second color is the text color
      // the last number is the font size
      if (imageSrc.startsWith("_COLORES_")) {
        let tmpParam   = imageSrc.split("_");
        this.colorInt  = new descartesJS.Color(tmpParam[2]);
        this.color     = new descartesJS.Color(tmpParam[3]);
        this.font_size = this.parser.parse(tmpParam[5]);
        imageSrc = "";
      }

      // get a real image
      if ((/^\[.*\]$/).test(imageSrc)) {
        this.imageSrc = this.parser.parse(imageSrc.slice(1, -1));
      }
      else {
        this.imageSrc = this.parser.parse(`'${imageSrc}'`);
      }

      // parses the custom style string and applies it.
      this.extra_style = values.extra_style || "";

      // empty style
      if (!this.extra_style) {
        this.conStyle = {};
      }
      else {
        this.customStyle = true;
        this.btnStyle = [];
        this.conStyleArray = [];
        this.conStyle = { textBorder: 3 };

        let tempo;
        let id;
        let value;
        let prefixRGB;

        for (let style_i of this.extra_style.split("|")) {
          tempo = style_i.split("=");
          if (tempo.length != 2) {
            continue;
          }

          id = tempo[0].trim();
          value = tempo[1].trim();
          prefixRGB = (value.includes("rgb")) ? "" : "#";

          switch (id) {
            case "class":
              this.cssClass = ` ${value}`;
            break;
            case "border":
              this.btnStyle.push({ type: "border-style", value: "solid" });
              this.btnStyle.push({ type: "border-width", value: `${value}px` });
            break;
            case "borderRadius":
              this.btnStyle.push({ type: "border-radius", value: `${value}px` });
              this.conStyleArray.push({ type: "border-radius", value: `${value}px` });
            break;
            case "borderColor":
              this.btnStyle.push({ type: "border-color", value: prefixRGB + value });
            break;
            case "overColor":
            case "downColor":
            case "inactiveColor":
            case "inactiveColorBorder":
            case "shadowTextColor":
            case "shadowBoxColor":
            case "shadowInsetBoxColor":
              this.conStyle[id] = prefixRGB + value;
            break;
            case "font":
              this.conStyle[id] = value.toLowerCase();
            break;
            case "shadowTextBlur":
            case "shadowTextOffsetX":
            case "shadowTextOffsetY":
            case "shadowBoxBlur":
            case "shadowBoxOffsetX":
            case "shadowBoxOffsetY":
            case "shadowInsetBoxBlur":
            case "shadowInsetBoxOffsetX":
            case "shadowInsetBoxOffsetY":
            case "textBorder":
            case "imgSizeW":
            case "imgSizeH":
              this.conStyle[id] = parseFloat(value) || 0;
            break;
            case "flat":
              this.flat = parseInt(value) == 1;
            break;
          }
        }
      }

      // parse the border color
      if (this.borderColor) {
        this.borderColor = new descartesJS.Color(this.borderColor);
      }
      
      // if font size is not set then calc in init()
      if (this.font_size == -1) {
        this.noFSize = true; 
      }

      // creates the container and canvas elements for the button
      let classContainer = (this.cssClass) ? ` ${this.cssClass} ` : "";

      this.container = descartesJS.newHTML("div", {
        class: "DescartesButtonContainer" + classContainer,
        id: this.id,
        style: `width:${this.w}px;height:${this.h}px;left:${this.x}px;top:${this.y}px;z-index:${this.zIndex};`,
      });

      // create the btn and the rendering context
      this.btn = descartesJS.newHTML("canvas", {
        width:  this.w * this.ratio,
        height: this.h * this.ratio,
        class: "DescartesButton",
        style: `left:0;top:0;width:${this.w}px;height:${this.h}px;touch-action:none;`, // touch-action:none is important for pointer events
      });

      this.ctx = this.btn.getContext("2d");
      this.ctx.imageSmoothingEnabled = false;

      // set the tooltip with the title html parameter
      if (this.tooltip) {
        this.btn.title = this.tooltip;
      }

      this.container.appendChild(this.btn);
      this.addControlContainer(this.container); 

      //
      this._loadImages();

      this.addEvents();

      // store old state for draw optimization
      this.previousState = {};
      
      this.init();
    }
    
    /**
     * Loads the button images (normal, over, down).
     * @private
     */
    _loadImages() {
      let imageSrc = (""+this.evaluator.eval(this.imageSrc)).trim();

      if (imageSrc) {
        this.image = this.imageOver = this.imageDown = null;

        // transparent image with vacio.gif
        if ((/vacio.gif$/i).test(imageSrc)) {
          this.image = { ready: true, isVacio: true };
        }
        // the image is not empty
        else {
          this.image = this.parent.getImage(imageSrc);
          let last_idx = imageSrc.lastIndexOf(".");
          let prefix = imageSrc.slice(0, last_idx);
          let suffix = imageSrc.slice(last_idx);

          // if the name is empty don't get over and down images
          if (prefix) {
            this.imageOver = this.parent.getImage(`${prefix}_over${suffix}`);
            this.imageDown = this.parent.getImage(`${prefix}_down${suffix}`);
          }
        }
      }
    }

    /**
     * Initial setup for the button.
     */
    init(force) {
      let expr = this.evaluator.eval(this.expresion)[0];
      this.x = expr[0];
      this.y = expr[1];
      if (expr.length == 4) {
        this.w = parseInt(expr[2]);
        this.h = parseInt(expr[3]);
      }

      // calculate font size if not explicitly set
      if (this.noFSize) {
        this.font_size = this.parser.parse(""+descartesJS.getFieldFontSize(this.h));
      }
      this.fs_evaluated = this.evaluator.eval(this.font_size);

      this.text_object = new descartesJS.TextObject({
        parent: { decimal_symbol: this.parent.decimal_symbol },
        evaluator: this.evaluator,
        decimals: this.decimals,
        fixed: false,
        align: "left",
        anchor: "center_center",
        width: this.parser.parse("0"),
        font_size: this.font_size,
        font_family: this.font_family,
        italics: this.italics,
        bold: this.bold,
        border: this.borderColor, 
        border_size: (this.conStyle) ? this.conStyle.textBorder : undefined,
        shadowBlur: (this.conStyle && this.conStyle.shadowTextColor) ? this.conStyle.shadowTextBlur || 1 : undefined,
        shadowOffsetX: (this.conStyle && this.conStyle.shadowTextColor) ? this.conStyle.shadowTextOffsetX || 0 : undefined,
        shadowOffsetY: (this.conStyle && this.conStyle.shadowTextColor) ? this.conStyle.shadowTextOffsetY || 2 : undefined,
        shadowColor: (this.conStyle && this.conStyle.shadowTextColor) ? this.conStyle.shadowTextColor: undefined,
      }, this.name);

      // Applies dynamic styles to the DOM elements
      this.btn.width  = this.w * this.ratio;
      this.btn.height = this.h * this.ratio;

      this.btn.setAttribute("style", `position:absolute;left:0;top:0;width:${this.w}px;height:${this.h}px;box-sizing:border-box;touch-action:none;`);
      this.container.setAttribute("style", `width:${this.w}px;height:${this.h}px;left:${this.x}px;top:${this.y}px;z-index:${this.zIndex};`);

      // Custom styles from extra_style
      if (this.btnStyle) {
        for (let { type, value } of this.btnStyle) {
          this.btn.style[type] = value;
        }
      }

      // 
      if (this.conStyleArray) {
        for (let { type, value } of this.conStyleArray) {
          this.container.style[type] = value;
        }
      }
      
      // 
      if (this.conStyle) {
        if (this.conStyle.shadowBoxColor) {
          this.container.style.boxShadow = `${this.conStyle.shadowBoxOffsetX || 0}px ${this.conStyle.shadowBoxOffsetY || 2}px ${this.conStyle.shadowBoxBlur || 2}px 1px ${this.conStyle.shadowBoxColor}`;
        }
        if (this.conStyle.shadowInsetBoxColor) {
          this.btn.style.boxShadow = `${this.conStyle.shadowInsetBoxOffsetX || 0}px ${this.conStyle.shadowInsetBoxOffsetY || -2}px ${this.conStyle.shadowInsetBoxBlur || 1}px 1px ${this.conStyle.shadowInsetBoxColor} inset`;
        }
      }

      // init the draw
      this.draw(force);
    }

    /**
     * Main update loop for the button.
     */
    update() {
      // check if the control is active and visible
      this.activeIfValue = (this.evaluator.eval(this.activeif) > 0);
      this.drawIfValue   = (this.evaluator.eval(this.drawif) > 0);

      let isVisible = ((this.space) ? this.space.drawIfValue : true) && this.drawIfValue;
      
      this.container.style.display = (isVisible) ? "block" : "none";

      if (isVisible) {
        this.draw();

        this.container.style.cursor = this.btn.style.cursor = this.activeIfValue ? "pointer" : "not-allowed";

        this.container.setAttribute("active", this.activeIfValue);

        // update the position and size
        this.updatePositionAndSize();
      }
      else {
        this.isPointerDown = false; // Reset state if hidden
      }
    }
    
    /**
     * Checks if a redraw is necessary by comparing current and previous state.
     * @param {Object} currentState - The current state to check.
     * @returns {boolean} - True if a redraw is required.
     * @private
     */
    _isRedrawRequired(currentState) {
      let prevState = this.previousState;

      for (let key in currentState) {
        if (currentState[key] !== prevState[key]) {
          return true;
        }
      }

      return false;
    }

    /**
     * Draw the button.
     */
    draw(force) {
      let backColor = this.colorInt.getColor();
      let textColor = this.color.getColor();
      let imageSrc  = (""+this.evaluator.eval(this.imageSrc)).trim();

      let currentState = {
        name: this.text_object.updateTextStr(),
        imageSrc: imageSrc,
        backColor: backColor,
        textColor: textColor,
        isPointerOver: this.isPointerOver,
        isPointerDown: this.isPointerDown,
        activeIfValue: this.activeIfValue,
        imageReady: (this.image) ? this.image.ready : false,
      };

      let redrawReq = this._isRedrawRequired(currentState);
      this.previousState = currentState;
      if ((!force) && (!redrawReq)) {
        return;
      }

      // if the image change then reload it
      this._loadImages();

      this.ctx.clearRect(0, 0, this.btn.width, this.btn.height);
      this.ctx.save();
      this.ctx.setTransform(this.ratio, 0, 0, this.ratio, 0, 0);

      // remove gradient
      this.container.removeAttribute("grad");

      let pressDisplacement = (this.isPointerDown) ? 1 : 0;

      // update the text to get the width
      let txtMetrics = this.text_object.getTextMetrics(descartesJS.ctx);

      ////////////////////////////////////////////////////////////////////////////////////
      // calculate the text position
      ////////////////////////////////////////////////////////////////////////////////////
      let textX, textY;

      // Horizontal
      if (this.text_align[1] == "center") {
        textX = Math.floor(this.w / 2 + pressDisplacement) - 0.5;
      }
      else if (this.text_align[1] == "left") {
        textX = txtMetrics.w / 2 + 5 + pressDisplacement;
      }
      else if (this.text_align[1] == "right") {
        textX = this.w - txtMetrics.w / 2 - 5 + pressDisplacement;
      }

      // Vertical
      if (this.text_align[0] == "center") {
        textY = Math.floor(this.h / 2 + pressDisplacement) - 0.5;
      }
      else if (this.text_align[0] == "top") {
        textY = txtMetrics.h / 2 + 4 + pressDisplacement;
      }
      else if (this.text_align[0] == "bottom") {
        textY = this.h - txtMetrics.h / 2 - 3 + pressDisplacement;
      }

      ////////////////////////////////////////////////////////////////////////////////////
      // calculate the image position
      ////////////////////////////////////////////////////////////////////////////////////
      let imgX, imgY;
      let imgW = (this.conStyle && this.conStyle.imgSizeW) || (this.image ? this.image.width : 0);
      let imgH = (this.conStyle && this.conStyle.imgSizeH) || (this.image ? this.image.height : 0);

      // Horizontal
      if (this.image_align[1] == "center") {
        imgX = Math.floor((this.w - imgW) / 2) + pressDisplacement;
      }
      else if (this.image_align[1] == "left") {
        imgX = pressDisplacement;
      }
      else if (this.image_align[1] == "right") {
        imgX = this.w - imgW + pressDisplacement;
      }

      // Vertical
      if (this.image_align[0] == "center") {
        imgY = Math.floor((this.h - imgH) / 2) + pressDisplacement;
      }
      else if (this.image_align[0] == "top") {
        imgY = pressDisplacement;
      }
      else if (this.image_align[0] == "bottom") {
        imgY = this.h - imgH + pressDisplacement;
      }

      ////////////////////////////////////////////////////////////////////////////////////
      // draw the background
      ////////////////////////////////////////////////////////////////////////////////////
      let hasImage = (this.image) && (this.image.ready);

      let int_color = this.colorInt.getColor();
        
      // if don't have an image draw the color background or if the image is not center
      if ((!hasImage) || (this.image_align[0] !== "center") || (this.image_align[1] !== "center") || (this.customStyle && this.image.isVacio) ) {
        if (int_color && canvasGradientPattern.test(int_color.constructor.name)) {
          this.ctx.fillStyle = int_color;
          this.ctx.fillRect(0, 0, this.w, this.h);
        }
        else {
          this.container.style.backgroundColor = int_color;
        }
      }

      if (hasImage) {
        if (this.image.complete) {
          // check if is a gif image
          if (imageSrc.match(gifPattern)) {
            this.btn.style.backgroundRepeat = "no-repeat";
            this.btn.style.backgroundImage = `url('${imageSrc}')`;
            this.btn.style.backgroundPosition = `${imgX}px ${imgY}px`;
          }
          else {
            this.ctx.drawImage(this.image, 0, 0, this.image.width, this.image.height, imgX, imgY, imgW, imgH);
          }
        }
        else if (this.image.isVacio) {
          this.container.style.backgroundColor = "transparent";
        }
      }
      else if (!hasImage && !this.flat && !this.isPointerDown) {
        // if not flat draw gradient or border
        this.drawLine(this.ctx, this.w - 1, 0, this.w - 1, this.h, "rgba(0,0,0,0.5)");
        this.drawLine(this.ctx, 0, 0, 0, this.h, "rgba(0,0,0,0.09)");
        this.drawLine(this.ctx, 1, 0, 1, this.h, "rgba(0,0,0,0.03)");
        this.container.setAttribute("grad", "true");
      }

      ////////////////////////////////////////////////////////////////////////////////////
      // draw the state overlays
      ////////////////////////////////////////////////////////////////////////////////////
      if (this.activeIfValue) {
        // over state
        if (this.isPointerOver) {
          if ((this.imageOver) && (this.imageOver.ready) && (this.imageOver.complete)) {
            let overSrc = imageSrc.replace(/(\.\w+)$/, "_over$1");
            if (overSrc.match(gifPattern)) {
              this.btn.style.backgroundImage = `url('${overSrc}')`;
            }
            else {
              this.ctx.drawImage(this.imageOver, imgX, imgY);
            }
          }
          else if (this.customStyle && this.conStyle.overColor) {
            this.container.style.backgroundColor = this.conStyle.overColor;
          }
        }

        // down state
        if (this.isPointerDown) {
          if ((this.imageDown) && (this.imageDown.ready) && (this.imageDown.complete)) {
            let downSrc = imageSrc.replace(/(\.\w+)$/, "_down$1");
            if (downSrc.match(gifPattern)) {
              this.btn.style.backgroundImage = `url('${downSrc}')`;
            }
            else {
              this.ctx.drawImage(this.imageDown, imgX, imgY);
            }
          }
          else if (this.customStyle && this.conStyle.downColor) {
            this.container.style.backgroundColor = this.conStyle.downColor;
          }
          else if ((!this.image) && (!this.flat)) {
            this.container.setAttribute("grad", "true");
            this.ctx.fillStyle = "rgba(0,0,0,0.09)";
            this.ctx.fillRect(0, 0, this.w, this.h);
          }
        }
      }

      ////////////////////////////////////////////////////////////////////////////////////
      // draw text and decorations
      ////////////////////////////////////////////////////////////////////////////////////
      this.ctx.font = `${this.italics} ${this.bold} ${this.fs_evaluated}px ${this.font_family}`;
      this.ctx.fillStyle = textColor;
      
      // border and shadow in the text
      if (this.customStyle && this.conStyle.shadowTextColor && this.conStyle.textBorder > 0) {
        this.ctx.lineWidth = this.conStyle.textBorder;
        this.ctx.strokeStyle = this.conStyle.shadowTextColor;
      }
      else if (this.borderColor) {
        this.ctx.lineWidth = parseInt(this.fs_evaluated/6);
        this.ctx.strokeStyle = this.borderColor.getColor();
      }

      // draw the text
      this.text_object.draw(this.ctx, textColor, textX, textY);

      // underline
      if (this.underlined) {
        this.ctx.strokeStyle = textColor;
        this.ctx.lineWidth = Math.floor(this.fs_evaluated * 0.1) || 2;
        this.ctx.lineCap = "round";
        let pressDisplacement = this.isPointerDown ? 1 : 0;
        let y = textY + Math.floor(this.fs_evaluated / 2) + Math.floor(this.fs_evaluated / 5) - 1.5;

        this.ctx.beginPath();
        this.ctx.moveTo(textX - txtMetrics.w / 2 + pressDisplacement, y);
        this.ctx.lineTo(textX + txtMetrics.w / 2 + pressDisplacement, y);
        this.ctx.stroke();
      }

      ////////////////////////////////////////////////////////////////////////////////////
      // draw inactive overlay
      ////////////////////////////////////////////////////////////////////////////////////
      if (!this.activeIfValue) {
        if ((this.customStyle) && (this.conStyle.inactiveColor)) {
          this.container.style.backgroundColor = this.conStyle.inactiveColor;
        }
        else {
          this.ctx.fillStyle = "rgba(240,240,240,0.6)";
          this.ctx.fillRect(0, 0, this.w, this.h);
        }
      }

      this.ctx.restore();
    }
    
    /**
     * Helper function to draw a line on the canvas
     * @param {2DContext} ctx the canvas context to draw
     * @param {Number} x1 the x position of the initial point
     * @param {Number} y1 the y position of the initial point
     * @param {Number} x2 the x position of the final point
     * @param {Number} y2 the y position of the final point
     * @param {String} strokeStyle the style of the stroke used to draw the line
     * @param {Number} lineWidth the width of the line to draw
     */
    drawLine(ctx, x1, y1, x2, y2, strokeStyle="#000", lineWidth=1) {
      ctx.lineWidth = lineWidth;
      ctx.strokeStyle = strokeStyle;
      let desp = (ctx.lineWidth % 2) * 0.5;

      ctx.beginPath();
      ctx.moveTo(Math.floor(x1) + desp, Math.floor(y1) + desp);
      ctx.lineTo(Math.floor(x2) + desp, Math.floor(y2) + desp);
      ctx.stroke();
    }
    
    /**
     * Registers unified Pointer Events for mouse and touch.
     * @private
     */
    addEvents() {
      let timer = null;

      /**
       * Repeat a function during a period of time, when the user click and hold the click in the button
       */
      let repeatAction = (isFirstTime) => {
        descartesJS.clearTimeout(timer);

        if ((this.isPointerDown) && (this.drawIfValue) && (this.activeIfValue)) {
          this.updateAndExecAction();
          timer = descartesJS.setTimeout(() => {
            repeatAction(false);
          }, (isFirstTime) ? 1000 : 100);
        }
      };

      /**
       * 
       */
      this.btn.addEventListener("pointerdown", (evt) => {
        // remove the focus of the controls
        this.parent.deactivateControls();
        this.btn.focus();

        // catch the pointer
        this.btn.setPointerCapture(evt.pointerId);

        descartesJS.preventDefault(evt);

        // blur other elements when clicked
        if (document.activeElement != document.body) {
          document.activeElement.blur();
        }

        this.whichBtn = descartesJS.whichBtn(evt);

        if ( (this.whichBtn == "L") && (this.activeIfValue) ) {
          this.isPointerDown = true;

          this.draw();

          if (this.action == "calculate") {
            // set the value of the control name
            this.evaluator.setVariable(this.id, this.evaluator.eval(this.valueExpr));
            repeatAction(true);
          }
        }
      });

      /**
       * 
       */
      let onPointerUpOrLeave = (evt) => {
        // needed for the save action
        descartesJS.newBlobContent = null;

        // remove the focus of the controls
        this.btn.focus();

        // release pointer
        this.btn.releasePointerCapture(evt.pointerId);

        descartesJS.preventDefault(evt);

        if ( (this.isPointerDown) && (this.action !== "calculate") ) {
          // set the value of the control name
          this.evaluator.setVariable(this.id, this.evaluator.eval(this.valueExpr));
          this.updateAndExecAction();
        }
        
        this.isPointerDown = false;

        // stop action repetition
        descartesJS.clearTimeout(timer);
        this.draw();

        // update the scene when the button is released
        if (this.action == "calculate") {
          this.parent.update();
        }
      };

      /**
       * 
       */
      this.btn.addEventListener("pointerup", onPointerUpOrLeave);

      /**
       * 
       */
      this.btn.addEventListener("pointerleave", (evt) => {
        this.isPointerOver = false;
        // treat the event like an up event, then stop the action
        onPointerUpOrLeave(evt);
      });

      /**
       * 
       */
      this.btn.addEventListener("pointerenter", (evt) => {
        descartesJS.preventDefault(evt);
        this.isPointerOver = true;
        this.draw();
      });

      /**
       * 
       */
      document.addEventListener("visibilitychange", () => {
        // needed for the save action
        descartesJS.newBlobContent = null;

        this.isPointerDown = false;
        descartesJS.clearTimeout(timer);
      });
    }
  }

  descartesJS.Button = Button;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let evaluator;
  let tmpIncr;
  let oldFieldValue;
  let oldValue;
  let resultValue;
  let incr;
  let decimals;
  let evalMin;
  let evalMax;
  let parseTrue;
  let tmp_image_dec_src;
  let tmp_image_inc_src;
  let int_color;

  class Spinner extends descartesJS.Control {
    /**
     * Descartes spinner control
     * @param {DescartesApp} parent the Descartes application
     * @param {Object} values the values of the spinner control
     */
    constructor(parent, values){
      // call the parent constructor
      super(parent, values);

      this.flat = this.image_dec_src && this.image_inc_src;
      this.btn_pos = this.btn_pos || "v_left";
      this.horizontal = (this.btn_pos == "h_left") || (this.btn_pos == "h_right") || (this.btn_pos == "h_left_right");
      this.label_color = this.label_color || new descartesJS.Color("e0e4e8", parent.evaluator);
      this.label_text_color = this.label_text_color || new descartesJS.Color("000000", parent.evaluator);

      // tabular index
      this.tabindex = ++parent.tabindex;

      this.initial_value = 0;
      try {
        this.initial_value = this.evaluator.eval(this.parser.parse(this.valueExprString));
      } catch(e) { console.log(e); }

      // control container
      this.container = descartesJS.newHTML("div", {
        class : "DescartesSpinnerContainer",
        id    : this.id,
      });
      this.divUp = descartesJS.newHTML("div", {
        class : "DJS_Up",
      });
      this.divDown = descartesJS.newHTML("div", {
        class : "DJS_Down",
      });
      this.field = descartesJS.newHTML("input", {
        type     : "text",
        id       : this.id+"_spinner",
        class    : "DescartesSpinnerField",
        tabindex : this.tabindex,
      });

      // the label
      this.label = descartesJS.newHTML("canvas", {
        class : "DescartesSpinnerLabel",
      });
      this.label_ctx = this.label.getContext("2d");
      this.ratio = parent.ratio;

      this.container.appendChild(this.label);
      this.container.appendChild(this.field);
      this.container.appendChild(this.divUp);
      this.container.appendChild(this.divDown);

      this.cover = descartesJS.newHTML("div", {
        class : "TextfieldCover"
      });
      if ( (this.keyboard) && (this.visible) ) {
        this.container.appendChild(this.cover);
      }

      this.addControlContainer(this.container);

      parseTrue = this.evaluator.parser.parse("1");

      // if the decimals are negative or zero
      this.originalIncr = this.incr;
      if ( (this.evaluator.eval(this.decimals) < 0) || (this.evaluator.eval(this.incr) == 0) ) {
        let tmpIncr = this.evaluator.eval(this.incr);

        if (tmpIncr > 0) {
          this.originalIncr = this.incr = this.evaluator.parser.parse(""+parseInt(tmpIncr));
        }
        else {
          this.incr = parseTrue;
        }
      }

      // check for images for the buttons
      if (this.image_dec_src) {
        if ((/^\[.*\]$/).test(this.image_dec_src)) {
          this.image_dec_src = this.parser.parse(this.image_dec_src.slice(1, -1));
        }
        else {
          this.image_dec_src = this.parser.parse(`'${this.image_dec_src}'`);
        }
        this.old_image_dec_src = (""+this.evaluator.eval(this.image_dec_src)).trim();
        this.image_dec = this.parent.getImage( this.old_image_dec_src );
      }
      if (this.image_inc_src) {
        if ((/^\[.*\]$/).test(this.image_inc_src)) {
          this.image_inc_src = this.parser.parse(this.image_inc_src.slice(1, -1));
        }
        else {
          this.image_inc_src = this.parser.parse(`'${this.image_inc_src}'`);
        }
        this.old_image_inc_src = (""+this.evaluator.eval(this.image_inc_src)).trim();
        this.image_inc = this.parent.getImage( this.old_image_inc_src );
      }

      // register the pointer events
      this.addEvents();

      // init the spinner parameters
      this.init();
    }

    /**
     * Init the spinner
     */
    init(force, maintain_val) {
      evaluator = this.evaluator;

      // validate the initial value
      if (!maintain_val) {
        this.value = this.validateValue(evaluator.eval(this.valueExpr));
      }

      // get the width of the initial value to determine the width of the text field
      let fieldValue = this.formatValue(this.value);

      // find the font size of the text field
      this.fieldFontSize = (evaluator.eval(this.font_size)>0) ? evaluator.eval(this.font_size) : descartesJS.getFieldFontSize(this.h);

      this.text_object = new descartesJS.TextObject({
        parent : {
          decimal_symbol : this.parent.decimal_symbol
        },
        evaluator : evaluator,
        decimals : this.decimals,
        fixed: false,
        align: "left",
        anchor: "center_center",
        width: this.parser.parse("0"),
        font_size: this.parser.parse(""+ this.fieldFontSize),
        font_family: this.font_family,
        italics: this.italics,
        bold: this.bold,
      }, this.name);

      let txt_width = this.text_object.getTextMetrics(this.label_ctx).w;

      let fieldValueSize = descartesJS.getTextWidth(fieldValue+"_", `${this.fieldFontSize}px ${descartesJS.sansserif_font}`);

      if (this.horizontal) {
        // for each element calculated width
        let canvasWidth = parseInt(this.h);
        let labelWidth = parseInt(this.w/2 - canvasWidth);
        let minTFWidth = fieldValueSize;
        let minLabelWidth = txt_width + parseInt(this.fieldFontSize);

        if (!this.visible) {
          labelWidth = this.w - 2*canvasWidth;
          minTFWidth = 0;
        }

        if (labelWidth < minLabelWidth) {
          labelWidth = minLabelWidth;
        }

        if (txt_width == 0) {
          labelWidth = 0;
        }

        if (this.w-labelWidth-canvasWidth < minTFWidth) {
          labelWidth = this.w - canvasWidth - minTFWidth;
        }

        if (labelWidth < 0) {
          labelWidth = 0;
        }

        let fieldWidth = this.w - (labelWidth + 2*canvasWidth);

        this.container.setAttribute("style", `width:${this.w}px;height:${this.h}px;left:${this.x}px;top:${this.y}px;z-index:${this.zIndex};background-color:transparent;`);

        this.divUp.setAttribute("style", `width:${canvasWidth}px;height:${canvasWidth}px;${(this.btn_pos == "h_left")?"left:"+(labelWidth+canvasWidth):"right:0"}px;top:0;${(this.flat)?'border-width:0;':''}`);
        this.divDown.setAttribute("style", `width:${canvasWidth}px;height:${canvasWidth}px;left:${labelWidth + ((this.btn_pos == "h_right")?fieldWidth:0)}px;top:0;${(this.flat)?'border-width:0;':''}`);

        this.btnSize = canvasWidth;

        this.field.setAttribute("style", `font-family:${descartesJS.sansserif_font};font-size:${this.fieldFontSize}px;width:${fieldWidth}px;height:${this.h}px;left:${canvasWidth + labelWidth + ((this.btn_pos == "h_left")?canvasWidth:((this.btn_pos == "h_right")?-canvasWidth:0))}px;text-align:center;`);
        this.cover.setAttribute("style", `width:${fieldWidth}px;height:${this.h}px;left:${canvasWidth + labelWidth + ((this.btn_pos == "h_left")?canvasWidth:((this.btn_pos == "h_right")?-canvasWidth:0))}px;text-align:center;`);

        this.field.value = fieldValue;
        if (!this.visible) {
          this.field.style.display = "none";
        }

        this.label.setAttribute("style", `font-size:${this.fieldFontSize}px;width:${labelWidth}px;height:${this.h}px;line-height:${this.h}px;background-color:${this.label_color.getColor()};color:${this.label_text_color.getColor()};`);

        this.label.width  = labelWidth * this.ratio;
        this.label.height = this.h * this.ratio;
      }
      else {
        // for each element calculated width
        let canvasWidth = 2 + parseInt(this.h/2);
        let labelWidth = parseInt(this.w/2 - canvasWidth/2);
        let minTFWidth = fieldValueSize;
        let minLabelWidth = txt_width + parseInt(this.fieldFontSize);

        if (!this.visible) {
          labelWidth = this.w - canvasWidth;
          minTFWidth = 0;
        }

        if (labelWidth < minLabelWidth) {
          labelWidth = minLabelWidth;
        }

        if (txt_width == 0) {
          labelWidth = 0;
        }

        if (this.w-labelWidth-canvasWidth < minTFWidth) {
          labelWidth = this.w - canvasWidth - minTFWidth;
        }

        if (labelWidth < 0) {
          labelWidth = 0;
        }

        let fieldWidth = this.w - (labelWidth + canvasWidth);

        this.container.setAttribute("style", `width:${this.w}px;height:${this.h}px;left:${this.x}px;top:${this.y}px;z-index:${this.zIndex};background-color:transparent;`);

        let divStyle = `width:${canvasWidth}px;left:${labelWidth+((this.btn_pos == "v_right")?fieldWidth:0)}px;`;

        this.divUp.setAttribute("style", `${divStyle}height:${this.h/2+1}px;top:0;${(this.flat)?'border-width:0;':''}`);
        this.divDown.setAttribute("style", `${divStyle}height:${this.h/2-1}px;top:${this.h/2+1}px;${(this.flat)?'border-width:0;':''}`);

        // use the smallest dimension so both vertical triangles keep the same size and fit inside divDown
        this.btnSize = Math.min(canvasWidth, Math.max(0, this.h/2 - 1));

        this.field.setAttribute("style", `font-family:${descartesJS.sansserif_font};font-size:${this.fieldFontSize}px;width:${fieldWidth}px;height:${this.h}px;left:${((this.btn_pos == "v_left")?canvasWidth:0) + labelWidth}px;`);
        this.cover.setAttribute("style", `width:${fieldWidth}px;height:${this.h}px;left:${((this.btn_pos == "v_left")?canvasWidth:0) + labelWidth}px;`);

        this.field.value = fieldValue;
        if (!this.visible) {
          this.field.style.display = "none";
        }

        this.label.setAttribute("style", `font-size:${this.fieldFontSize}px;width:${labelWidth}px;height:${this.h}px;line-height:${this.h}px;background-color:${this.label_color.getColor()};color:${this.label_text_color.getColor()};`);

        this.label.width  = labelWidth * this.ratio;
        this.label.height = this.h * this.ratio;
      }

      if (this.horizontal) {
        this.divUp.setAttribute("dir", "H");
        this.divDown.setAttribute("dir", "H");
      }
      else {
        this.divUp.setAttribute("dir", "V");
        this.divDown.setAttribute("dir", "V");
      }

      this.divUp.style.setProperty("--w", this.btnSize + "px");
      this.divDown.style.setProperty("--w", this.btnSize + "px");

      if (this.image_dec && this.image_dec.ready) {
        this.divDown.style["background-image"] = `url(${this.image_dec.src})`;
        this.divDown.removeAttribute("dir");
      }
      if (this.image_inc && this.image_inc.ready) {
        this.divUp.style["background-image"] = `url(${this.image_inc.src})`;
        this.divUp.removeAttribute("dir");
      }

      // register the control value
      evaluator.setVariable(this.id, this.value);
    }

    /**
     * Update the spinner
     */
    update() {
      evaluator = this.evaluator;

      if (evaluator.eval(this.decimals) < 0) {
        tmpIncr = evaluator.eval(this.incr);

        if (tmpIncr > 0) {
          this.originalIncr = this.incr = evaluator.parser.parse(""+parseInt(tmpIncr));
        }
        else {
          this.incr = parseTrue;
        }
      }
      else {
        this.incr = (evaluator.eval(this.originalIncr) !== 0) ? this.originalIncr : parseTrue;
      }

      // check if the control is active and visible
      this.activeIfValue = (evaluator.eval(this.activeif) > 0);
      this.drawIfValue   = (evaluator.eval(this.drawif) > 0);

      // enable or disable the control
      this.field.disabled = !this.activeIfValue;
      this.divUp.setAttribute("active",   !this.field.disabled);
      this.divDown.setAttribute("active", !this.field.disabled);

      // hide or show the spinner control
      if (this.drawIfValue) {
        this.updateStyle();
        this.container.style.display = "block";
      }
      else {
        this.click = false;
        this.container.style.display = "none";
      }

      // change in the images of the buttons
      if (this.image_dec) {
        tmp_image_dec_src = (""+this.evaluator.eval(this.image_dec_src)).trim();
        if (this.old_image_dec_src !== tmp_image_dec_src) {
          this.divDown.style["background-image"] = `url(${tmp_image_dec_src})`;
          this.divDown.removeAttribute("dir");
          this.old_image_dec_src = tmp_image_dec_src;
        }
      }
      if (this.image_inc) {
        tmp_image_inc_src = (""+this.evaluator.eval(this.image_inc_src)).trim();
        if (this.old_image_inc_src !== tmp_image_inc_src) {
          this.divUp.style["background-image"] = `url(${tmp_image_inc_src})`;
          this.divUp.removeAttribute("dir");
          this.old_image_inc_src = tmp_image_inc_src;
        }
      }

      // update the position and size
      this.updatePositionAndSize();

      this.divUp.style.setProperty("--w", this.btnSize + "px");
      this.divDown.style.setProperty("--w", this.btnSize + "px");

      if ( !(this.parent.animation.playing) || (document.activeElement != this.field) ) {
        oldFieldValue = this.field.value;
        oldValue = this.value;

        // update the spinner value
        this.value = this.validateValue( evaluator.getVariable(this.id) );
        this.field.value = this.formatValue(this.value);

        if ((this.value == oldValue) && (this.field.value != oldFieldValue)) {
          // update the spinner value
          this.value = this.validateValue(oldFieldValue);
          this.field.value = this.formatValue(this.value);
        }

        // register the control value
        evaluator.setVariable(this.id, this.value);
      }

      //
      this.label_ctx.setTransform(this.ratio, 0, 0, this.ratio, 0, 0);

      this.label_ctx.clearRect(0, 0, this.label.width, this.label.height);

      int_color = this.label_color.getColor();
      if (int_color && (/CanvasGradient|CanvasPattern/).test(int_color.constructor.name)) {
        this.label_ctx.fillStyle = int_color;
        this.label_ctx.fillRect(0, 0, this.label_ctx.canvas.width, this.label_ctx.canvas.height);
      }

      if (this.text_object.getTextMetrics(this.label_ctx).w > this.label.width/this.ratio) {
        this.text_object.anchor = "center_left";
        this.text_object.draw(this.label_ctx, this.label_text_color.getColor(), 5, this.label.height/this.ratio/2);
      }
      else {
        this.text_object.anchor = "center_center";
        this.text_object.draw(this.label_ctx, this.label_text_color.getColor(), this.label.width/this.ratio/2, this.label.height/this.ratio/2);
      }
      this.label_ctx.setTransform(1, 0, 0, 1, 0, 0);
    }

    /**
     * Update the pressed/idle style of the spinner buttons
     */
    updateStyle() {
      this.divUp.style.backgroundColor = (this.flat) ? "transparent" : ((this.up) ? "#bfbfbf" : "");
      this.divUp.setAttribute("push", this.up);

      this.divDown.style.backgroundColor = (this.flat) ? "transparent" : ((this.down) ? "#bfbfbf" : "");
      this.divDown.setAttribute("push", this.down);
    }

    /**
     * Validate if the value is in the range [min, max]
     * @param {String|Number} value the value to validate
     * @return {Number} return the validated value as a number
     */
    validateValue(value) {
      evaluator = this.evaluator;

      if (!isNaN(parseFloat(value))) {
        // remove the exponential notation of the number and convert it to a fixed notation
        if ((""+value).includes("e")) {
          value = parseFloat(value).toFixed(20);
        }
      }
      value = (value != undefined) ? (""+value) : "0";

      let tmp = value.replace(this.parent.decimal_symbol, ".");
      if (tmp == parseFloat(tmp)) {
        resultValue = parseFloat(tmp);
      }
      else {
        resultValue = parseFloat( evaluator.eval( evaluator.parser.parse(tmp) ) );
      }

      // if the value is a string that does not represent a number, parseFloat returns NaN
      if (isNaN(resultValue)) {
        resultValue = 0;
      }

      evalMin = evaluator.eval(this.min);
      evalMax = evaluator.eval(this.max);

      if (evalMin === "") {
        evalMin = -Infinity;
      }
      if (evalMax === "") {
        evalMax = Infinity;
      }

      // clamp to [min, max]
      resultValue = Math.min( Math.max(resultValue, evalMin), evalMax );

      if (this.discrete) {
        incr = evaluator.eval(this.incr);
        resultValue = (incr == 0) ? 0 : this.initial_value + (incr * Math.round((resultValue-this.initial_value) / incr));
      }

      decimals = evaluator.eval(this.decimals);
      if (decimals <= 0) {
        decimals = 0;
      }

      resultValue = parseFloat(parseFloat(resultValue).toFixed(decimals));

      return resultValue;
    }

    /**
     * Increase the value of the spinner
     */
    increase() {
      this.changeValue( parseFloat(this.value) + this.evaluator.eval(this.incr) );
    }

    /**
     * Decrease the value of the spinner
     */
    decrease() {
      this.changeValue( parseFloat(this.value) - this.evaluator.eval(this.incr) );
    }

    /**
     * Change the spinner value
     */
    changeValue(value) {
      if (this.activeIfValue) {
        this.value = this.validateValue(value);
        this.field.value = this.formatValue(this.value);

        // register the control value
        this.evaluator.setVariable(this.id, this.value);

        this.updateAndExecAction();
      }
    }

    /**
     * Register the pointer events
     */
    addEvents() {
      const self = this;
      const delay = 400;
      let timer;

      // prevent the default browser actions (like scrolling) on the interactive elements
      self.label.style.touchAction = self.divUp.style.touchAction = self.divDown.style.touchAction = "none";

      // Prevent default events on the label
      self.label.addEventListener("pointerdown", descartesJS.preventDefault);

      /**
       * Repeat a function during a period of time, when the user presses and holds a button
       * @param {Number} delayTime The delay time between function repetitions
       * @param {Function} fun The function to execute
       * @param {Boolean} firstTime A flag to indicate if it is the first time
       * @private
       */
      function repeat(delayTime, fun, firstTime) {
        descartesJS.clearTimeout(timer);

        if (self.up || self.down) {
          fun.call(self);
          delayTime = (firstTime) ? delayTime : Math.max(delayTime-50, 25);
          timer = descartesJS.setTimeout(function() { repeat(delayTime, fun); }, delayTime);
        }
      }

      /**
       * Keydown event handler for the input field
       * @private
       */
      self.field.addEventListener("keydown", (evt) => {
        // responds to Enter key
        if (evt.keyCode == 13) {
          self.changeValue(self.field.value);
        }
      });

      /**
       * Pointer down handler for the "up" button
       * @param {PointerEvent} evt
       * @private
       */
      function onPointerDown_UpButton(evt) {
        descartesJS.preventDefault(evt);

        self.whichBtn = descartesJS.whichBtn(evt);

        if ((self.whichBtn == "L") && (self.activeIfValue)) {
          self.up = true;
          repeat(delay, self.increase, true);
        }
      }
      self.divUp.addEventListener("pointerdown", onPointerDown_UpButton);

      /**
       * Pointer down handler for the "down" button
       * @param {PointerEvent} evt
       * @private
       */
      function onPointerDown_DownButton(evt) {
        descartesJS.preventDefault(evt);

        self.whichBtn = descartesJS.whichBtn(evt);

        if ((self.whichBtn == "L") && (self.activeIfValue)) {
          self.down = true;
          repeat(delay, self.decrease, true);
        }
      }
      self.divDown.addEventListener("pointerdown", onPointerDown_DownButton);

      /**
       * Pointer leave handler for the "up" button. Replaces "mouseout".
       * @param {PointerEvent} evt
       * @private
       */
      function onPointerLeave_UpButton(evt) {
        self.up = false;
        descartesJS.clearTimeout(timer);
        descartesJS.preventDefault(evt);
        self.updateStyle();
      }
      self.divUp.addEventListener("pointerleave", onPointerLeave_UpButton);

      /**
       * Pointer leave handler for the "down" button
       * @param {PointerEvent} evt
       * @private
       */
      function onPointerLeave_DownButton(evt) {
        self.down = false;
        descartesJS.clearTimeout(timer);
        descartesJS.preventDefault(evt);
        self.updateStyle();
      }
      self.divDown.addEventListener("pointerleave", onPointerLeave_DownButton);

      /**
       * Unified pointer up/cancel handler for both buttons.
       * This stops the repeat timer when the pointer is released anywhere on the screen.
       * @private
       */
      function onPointerUp_AnyButton() {
        if ((self.up) || (self.down)) {
          self.up = false;
          self.down = false;
          descartesJS.clearTimeout(timer);
          self.updateStyle();
        }
      }
      window.addEventListener("pointerup", onPointerUp_AnyButton);
      window.addEventListener("pointercancel", onPointerUp_AnyButton);

      /** */
      self.divUp.addEventListener("pointerup", (evt) => {
        descartesJS.preventDefault(evt);
        onPointerUp_AnyButton();
      });
      self.divDown.addEventListener("pointerup", (evt) => {
        descartesJS.preventDefault(evt);
        onPointerUp_AnyButton();
      });

      /**
       * Handle visibility change to stop interaction if the tab becomes hidden.
       */
      document.addEventListener("visibilitychange", () => {
        self.up = self.down = false;
        descartesJS.clearTimeout(timer);
        self.updateStyle();
      });

      /**
       * Handle blur event on the text field.
       */
      self.field.addEventListener("blur", () => {
        if (self.drawIfValue) {
          self.changeValue(self.field.value, true);
        }
      });

      /**
       * Ensure the text field gets focus on click.
       */
      self.field.addEventListener("click", (evt) => {
        evt.target.focus();
      });

      /**
       * Handle click on the cover to show the virtual keyboard.
       */
      self.cover.addEventListener("click", () => {
        let pos = self.evaluator.eval(self.kbexp);

        if (self.activeIfValue) {
          self.parent.keyboard.show(
            self,
            self.kblayout,
            pos[0][0] || 0,
            pos[0][1] || 0,
            self.id,
            self.field,
            self.onlyText
          );
        }
      });
    }
  }

  descartesJS.Spinner = Spinner;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let evaluator;
  let int_color;

  class Checkbox extends descartesJS.Control {
    /**
     * Descartes checkbox control
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the checkbox control
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);

      this.label_color      = this.label_color      || new descartesJS.Color("e0e4e8", parent.evaluator);
      this.label_text_color = this.label_text_color || new descartesJS.Color("000000", parent.evaluator);

      this.typeCtr = "checkbox";
      this.pressed = values.pressed || false;

      // checkbox or radio button
      this.radio_group = (values.radio_group || "").trim();
      if (this.radio_group !== "") {
        this.typeCtr = "radio";
      }

      // tabular index
      this.tabindex = ++parent.tabindex;

      // control container
      this.containerControl = descartesJS.newHTML("div", {
        class : "DescartesCheckboxContainer",
        id    : this.id,
      });

      // the checkbox
      this.checkbox = descartesJS.newHTML("input", {
        type     : this.typeCtr,
        id       : this.id + this.typeCtr,
        class    : "DescartesCheckbox",
        tabindex : this.tabindex,
      });

      if (this.radio_group !== "") {
        this.checkbox.setAttribute("name", this.radio_group);
      }
      this.checkbox.internalID = this.id;

      // the label
      this.label = descartesJS.newHTML("canvas", {
        class : "DescartesCheckboxLabel",
      });
      this.label_ctx = this.label.getContext("2d");
      this.ratio = parent.ratio;

      // the dummyLabel
      this.dummyLabel = descartesJS.newHTML("label", {
        "for" : this.id+this.typeCtr,
      });

      this.value = this.evaluator.eval(this.valueExpr);
      this.evaluator.setVariable(this.id, this.value);

      // add the elements to the container
      this.containerControl.appendChild(this.label);
      this.containerControl.appendChild(this.checkbox);
      this.containerControl.appendChild(this.dummyLabel);

      this.addControlContainer(this.containerControl);

      // register the mouse and touch events
      this.addEvents();

      this.init();
    };

    /**
     * Init the checkbox
     */
    init(changeSizePos) {
      evaluator = this.evaluator;

      // find the font size of the checkbox
      this.labelFontSize = (evaluator.eval(this.font_size)>0) ? evaluator.eval(this.font_size) : descartesJS.getFieldFontSize(this.h);
      let labelWidth = Math.max(this.w - this.h, 0);

      //new
      this.text_object = new descartesJS.TextObject({
        parent : {
          decimal_symbol : this.parent.decimal_symbol
        },
        evaluator : evaluator,
        decimals : this.decimals,
        fixed: false,
        align: "left",
        anchor: "center_center",
        width: this.parser.parse("0"),
        font_size: this.parser.parse(""+ this.labelFontSize),
        font_family: this.font_family,
        italics: this.italics,
        bold: this.bold,
      }, this.name);

      this.containerControl.setAttribute("style", `width:${this.w}px;height:${this.h}px;left:${this.x}px;top:${this.y}px;z-index:${this.zIndex};`);

      if (this.position == "right") {
        this.dummyLabel.setAttribute("style", `position:absolute;width:${this.h}px;height:${this.h}px;left:${labelWidth}px;`);

        this.checkbox.setAttribute("style", `width:${this.h}px;height:${this.h}px;left:${labelWidth}px;`);
        this.label.setAttribute("style", `font-size:${this.labelFontSize}px;width:${labelWidth}px;height:${this.h}px;line-height:${this.h}px;background-color:${this.label_color.getColor()};color:${this.label_text_color.getColor()};`);
      }
      else {
        this.dummyLabel.setAttribute("style", `position:absolute;width:${this.h}px;height:${this.h}px;left:0;`);

        this.checkbox.setAttribute("style", `width:${this.h}px;height:${this.h}px;left:0;`);
        this.label.setAttribute("style", `font-size:${this.labelFontSize}px;width:${labelWidth}px;height:${this.h}px;line-height:${this.h}px;background-color:${this.label_color.getColor()};color:${this.label_text_color.getColor()};left:${this.h}px`);
      }

      this.checkbox.checked = (evaluator.getVariable(this.id) != 0);

      this.label.width  = labelWidth*this.ratio;
      this.label.height = this.h*this.ratio;

      this.update();
    };

    /**
     * Update the checkbox
     */
    update() {
      evaluator = this.evaluator;

      // check if the control is active and visible
      this.activeIfValue = (evaluator.eval(this.activeif) > 0);
      this.drawIfValue   = (evaluator.eval(this.drawif) > 0);

      // enable or disable the control
      this.checkbox.disabled = !this.activeIfValue;

      // hide or show the checkbox control
      this.containerControl.style.display = (this.drawIfValue) ? "block" : "none";

      if ( !(this.parent.animation.playing) || (document.activeElement != this.checkbox)) {
        let oldVal = (evaluator.getVariable(this.id) !== 0) ? 1 : 0;

        // update the checkbox value
        if (this.radio_group == "") {
          if (this.pressed) {
            this.value = (this.checkbox.checked) ? 1 : 0;
            this.pressed = false;
          }
          else {
            this.value = oldVal;
            this.checkbox.checked = (this.value !== 0);
          }

          // register the control value
          evaluator.setVariable(this.id, this.value);
        }
        // update the radio button value
        else {
          this.value = evaluator.getVariable(this.id);
          evaluator.setVariable(this.radio_group, 0);

          let radios = document.querySelectorAll(`[name=${this.radio_group}]`);
          let last_radio_checked = -1;

          if (this.pressed) {
            for (let i=radios.length-1; i>=0; i--) {
              evaluator.setVariable(radios[i].internalID, 0);
              radios[i].checked = false;
            }

            evaluator.setVariable(this.id, 1);
            this.checkbox.checked = true;
            this.value = 1;
            evaluator.setVariable(this.radio_group, this.id);
            this.pressed = 0;
          }
          else {
            for (let i=radios.length-1; i>=0; i--) {
              last_radio_checked = (evaluator.getVariable(radios[i].internalID) != 0) ? i : last_radio_checked;
              evaluator.setVariable(radios[i].internalID, 0);
              radios[i].checked = false;
            }

            if (last_radio_checked >= 0) {
              evaluator.setVariable(radios[last_radio_checked].internalID, 1);
              radios[last_radio_checked].checked = true;
              evaluator.setVariable(this.radio_group, radios[last_radio_checked].internalID);
            }

            this.value = (this.checkbox.checked) ? 1 : 0;
          }
        }

      }

      // update the position and size
      this.updatePositionAndSize();

      //
      this.label_ctx.setTransform(this.ratio, 0, 0, this.ratio, 0, 0);

      this.label_ctx.clearRect(0, 0, this.label.width, this.label.height);

      int_color = this.label_color.getColor();
      if (int_color && (/CanvasGradient|CanvasPattern/).test(int_color.constructor.name)) {
        this.label_ctx.fillStyle = int_color;
        this.label_ctx.fillRect(0, 0, this.label_ctx.canvas.width, this.label_ctx.canvas.height);
      }

      if (this.text_object.getTextMetrics(this.label_ctx).w > this.label.width/this.ratio) {
        this.text_object.anchor = "center_left";
        this.text_object.draw(this.label_ctx, this.label_text_color.getColor(), 5, this.label.height/this.ratio/2); 
      }
      else {
        this.text_object.anchor = "center_center";
        this.text_object.draw(this.label_ctx, this.label_text_color.getColor(), this.label.width/this.ratio/2, this.label.height/this.ratio/2);
      }
      this.label_ctx.setTransform(1, 0, 0, 1, 0, 0);
    }

    /**
     * Register the mouse and touch events
     */
    addEvents() {
      // prevent the default events in the label
      this.label.ontouchstart = this.label.onmousedown = this.dummyLabel.onmousedown = descartesJS.preventDefault;

      /*
       * Prevent an error with the focus of a checkbox
       */
      this.checkbox.addEventListener("click", () => {
        this.pressed = true;
        this.updateAndExecAction();
      });
    }
  }

  descartesJS.Checkbox = Checkbox;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let evaluator;
  let oldFieldValue;
  let oldValue;
  let resultValue;
  let evalMin;
  let evalMax;
  let int_color;
  let tmp_answer;

  class TextField extends descartesJS.Control {
    /**
     * Descartes text field control
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the text field control
     */
    constructor(parent, values){
      // call the parent constructor
      super(parent, values);

      this.label_color = this.label_color || new descartesJS.Color("e0e4e8", parent.evaluator);
      this.label_text_color = this.label_text_color || new descartesJS.Color("000000", parent.evaluator);

      if (this.valueExprString === undefined) {
        this.valueExprString = (this.onlyText) ? '0' : "";
      }

      // the evaluation of the control
      this.ok = 0;

      // tabular index
      this.tabindex = ++parent.tabindex;
      
      // if the answer exist
      if (this.evaluate) {
        if (this.answer) {
          tmp_answer = this.answer.match(/^krypto_(.*)$/);

          // the answer is encrypted
          if (tmp_answer) {
            this.answer = (new descartesJS.Krypto()).decode(tmp_answer[1]);
          }

          this.answer = descartesJS.answerRegEx(this.answer, this.evaluator, this.onlyText);
        }
        // if the evaluate checkbox is marked but no answer is given, then don't evaluate
        else {
          this.evaluate = false;
        }
      }

      // if the text field is only text, then the value has to fulfill the validation norms
      if (this.onlyText) {
        if ( !(/^'.*'$/).test(this.valueExprString) ) {
          this.valueExpr = this.evaluator.parser.parse( `'${this.valueExprString}'` );
        }

        /**
         * validate value for a only text control
         */
        this.validateValue = function(value) {
          value = ""+value;
          if ( (value == "''") || (value == "'") ) {
            return "";
          }

          if (value && (/^'.*'$/).test(value)) {
            return value.slice(1, -1);
          }

          return value;
        }
        this.formatValue = function(value) {
          return ""+value;
        }
      }

      // control container
      this.containerControl = descartesJS.newHTML("div", {
        class : "DescartesTextFieldContainer",
        id    : this.id,
      });

      // the text field
      this.field = descartesJS.newHTML("input", {
        type     : "text",
        id       : this.id + "TextField",
        class    : "DescartesTextFieldField",
        tabindex : this.tabindex,
      });

      // the label
      this.label = descartesJS.newHTML("canvas", {
        class : "DescartesTextFieldLabel",
      });
      this.label_ctx = this.label.getContext("2d");
      this.ratio = parent.ratio;

      // add the elements to the container
      this.containerControl.appendChild(this.label);
      this.containerControl.appendChild(this.field);

      this.cover = descartesJS.newHTML("div", {
        class : "TextfieldCover"
      });
      if (this.keyboard) {
        this.containerControl.appendChild(this.cover);
      }

      this.activoStr = this.id + ".activo";
      this.activeStr = this.id + ".active";

      this.addControlContainer(this.containerControl);

      // register the mouse and touch events
      this.addEvents();

      this.init();
    }

    /**
     * Init the text field
     */
    init(changeSizePos) {
      evaluator = this.evaluator;

      // validate the initial value
      if (!changeSizePos) {
        this.value = this.validateValue( evaluator.eval(this.valueExpr) );
      }

      // get the width of the initial value to determine the width of the text field
      let fieldValue = this.formatValue(this.value);

      // find the font size of the text field
      this.fieldFontSize = (evaluator.eval(this.font_size)>0) ? evaluator.eval(this.font_size) : descartesJS.getFieldFontSize(this.h);

      this.text_object = new descartesJS.TextObject({
        parent : {
          decimal_symbol : this.parent.decimal_symbol
        },
        evaluator : evaluator,
        decimals : this.decimals,
        fixed: false,
        align: "left",
        anchor: "center_center",
        width: this.parser.parse("0"),
        font_size: this.parser.parse(""+ this.fieldFontSize),
        font_family: this.font_family,
        italics: this.italics,
        bold: this.bold,
      }, this.name);
      let txt_width = this.text_object.getTextMetrics(this.label_ctx).w

      let fieldValueSize = descartesJS.getTextWidth(fieldValue+"_", `${this.fieldFontSize}px ${descartesJS.sansserif_font}`);

      // widths are calculated for each element
      let labelWidth = parseInt(this.w/2);
      let minTFWidth = fieldValueSize;
      let minLabelWidth = txt_width + parseInt(this.fieldFontSize);

      if (!this.visible) {
        labelWidth = this.w;
        minTFWidth = 0;
      }

      if (labelWidth < minLabelWidth) {
        labelWidth = minLabelWidth;
      }

      if (txt_width == 0) {
        labelWidth = 0;
      }

      if (this.w-labelWidth < minTFWidth) {
        labelWidth = this.w - minTFWidth;
      }

      if (labelWidth < 0) {
        labelWidth = 0;
      }

      let fieldWidth = this.w - (labelWidth);

      this.containerControl.setAttribute("style", `width:${this.w}px;height:${this.h}px;left:${this.x}px;top:${this.y}px;z-index:${this.zIndex};`);

      this.field.setAttribute("style", `font-size:${this.fieldFontSize}px;width:${fieldWidth}px;height:${this.h}px;left:${labelWidth}px; font-family:${(this.font_family == "Serif")?descartesJS.serif_font:((this.font_family == "Monospaced")?descartesJS.monospace_font:descartesJS.sansserif_font)};`);
      this.field.value = fieldValue;
      this.cover.setAttribute("style", `;width:${fieldWidth}px;height:${this.h}px;left:${labelWidth}px;`);

      this.label.setAttribute("style", `font-size:${this.fieldFontSize}px;width:${labelWidth}px;height:${this.h}px;line-height:${this.h}px;background-color:${this.label_color.getColor()};color:${this.label_text_color.getColor()};`);

      this.label.width  = labelWidth * this.ratio;
      this.label.height = this.h * this.ratio;

      // if the text field evaluates, get the ok value
      if (this.evaluate) {
        this.ok = this.evalAnswer();
      }

      // register the control value
      this.evaluator.setVariable(this.id, this.value);
      this.evaluator.setVariable(this.id+".ok", this.ok);

      this.oldValue = this.value;

      this.update();
    }

    /**
     * Update the text field
     */
    update() {
      evaluator = this.evaluator;

      // check if the control is active and visible
      this.activeIfValue = (evaluator.eval(this.activeif) > 0);
      this.drawIfValue   = (evaluator.eval(this.drawif) > 0);

      // enable or disable the control
      this.field.disabled = !this.activeIfValue;

      // hide or show the text field control
      this.containerControl.style.display = (this.drawIfValue) ? "block" : "none";

      if ( !(this.parent.animation.playing) || (document.activeElement != this.field)) {
        oldFieldValue = this.field.value;
        oldValue = this.value;

        // update the text field value
        this.value = this.validateValue( evaluator.getVariable(this.id) );
        this.field.value = this.formatValue(this.value);

        if ((this.value === oldValue) && (this.field.value != oldFieldValue)) {
          // update the spinner value
          this.value = this.validateValue(oldFieldValue);
          this.field.value = this.formatValue(this.value);
        }

        // register the control value
        evaluator.setVariable(this.id, this.value);
      }

      // update the position and size
      this.updatePositionAndSize();

      //
      this.label_ctx.setTransform(this.ratio, 0, 0, this.ratio, 0, 0);

      this.label_ctx.clearRect(0, 0, this.label.width, this.label.height);

      int_color = this.label_color.getColor();
      if (int_color && (/CanvasGradient|CanvasPattern/).test(int_color.constructor.name)) {
        this.label_ctx.fillStyle = int_color;
        this.label_ctx.fillRect(0, 0, this.label_ctx.canvas.width, this.label_ctx.canvas.height);
      }
      
      if (this.text_object.getTextMetrics(this.label_ctx).w > this.label.width/this.ratio) {
        this.text_object.anchor = "center_left";
        this.text_object.draw(this.label_ctx, this.label_text_color.getColor(), 5, this.label.height/this.ratio/2); 
      }
      else {
        this.text_object.anchor = "center_center";
        this.text_object.draw(this.label_ctx, this.label_text_color.getColor(), this.label.width/this.ratio/2, this.label.height/this.ratio/2);
      }
      this.label_ctx.setTransform(1, 0, 0, 1, 0, 0);
    }

    /**
     * Validate if the value is in the range [min, max]
     * @param {String} value the value to validate
     * @return {Number} return the value like a number,
     *                         is greater than the upper limit then return the upper limit
     *                         is less than the lower limit then return the lower limit
     */
    validateValue(value) {
      // if the value is an empty text
      if ((value === "") || (value == "''")) {
        return "";
      }

      evaluator = this.evaluator;

      let tmp = (""+value).replace(this.parent.decimal_symbol_regexp, ".");
      if (tmp == parseFloat(tmp)) {
        resultValue = parseFloat(tmp);
      }
      else {
        resultValue = parseFloat( evaluator.eval( evaluator.parser.parse(tmp) ) );
      }

      // if the value is a string that do not represent a number, parseFloat return NaN
      if (isNaN(resultValue)) {
        resultValue = 0;
      }

      evalMin = evaluator.eval(this.min);
      evalMax = evaluator.eval(this.max);
      
      if (evalMin === "") {
        evalMin = -Infinity;
      }
      if (evalMax === "") {
        evalMax = Infinity;
      }

      // if is less than the lower limit
      if (resultValue < evalMin) {
        resultValue = evalMin;
      }

      // if is greater than the upper limit
      if (resultValue > evalMax) {
        resultValue = evalMax;
      }

      if (this.discrete) {
        let incr = evaluator.eval(this.incr);
        resultValue = (incr === 0) ? 0 : (incr * Math.round(resultValue / incr));
      }

      resultValue = parseFloat(parseFloat(resultValue).toFixed(evaluator.eval(this.decimals)));

      return resultValue;
    }

    /**
     * Format the value with the number of decimals, the exponential representation and the decimal symbol
     * @param {String} value that value to format
     * @return {String} return the value with the format applied
     */
    formatValue(value) {
      if (value === "") {
        return value;
      }

      return super.formatValue(value);
    }

    /**
     * Change the text field value
     * @param {String} value is the new value to update the text field
     */
    changeValue(value) {
      if (this.activeIfValue) {
        this.value = this.validateValue(value);
        this.field.value = this.formatValue(this.value);

        // if the text field evaluates, get the ok value
        if (this.evaluate) {
          this.ok = this.evalAnswer();
        }

        // register the control value
        this.evaluator.setVariable(this.id, this.value);
        this.evaluator.setVariable(this.id+".ok", this.ok);

        this.updateAndExecAction();
      }
    }

    /**
     * @return
     */
    evalAnswer() {
      return descartesJS.esCorrecto(this.answer, this.value, this.evaluator);
    }

    /**
     * Deactivate the control
     */
    deactivate() {
      this.evaluator.setVariable(this.activoStr, 0);
      this.evaluator.setVariable(this.activeStr, 0);
    }

    /**
     * Register the mouse and touch events
     */
    addEvents() {
      // prevent the default events int the label
      this.label.addEventListener("touchstart", descartesJS.preventDefault);
      this.label.addEventListener("mousedown",  descartesJS.preventDefault);

      /**
       * 
       */
      this.field.addEventListener("mousedown", () => {
        this.parent.deactivateControls();
        this.evaluator.setVariable(this.activoStr, 1);
        this.evaluator.setVariable(this.activeStr, 1);
        this.parent.update();
      });

      /**
       * 
       */
      this.field.addEventListener("blur", () => {
        if (this.drawIfValue) {
          this.changeValue(this.field.value, true);
        }
      });

      /**
       *
       */      
      this.field.addEventListener("keydown", (evt) => {
        if (this.activeIfValue) {
          // responds to enter
          if (evt.keyCode == 13) {
            this.changeValue(this.field.value, true);
          }
        }
      });

      /*
       * Prevent an error with the focus of a text field
       */
      this.field.addEventListener("click", (evt) => {
        evt.target.focus();
      });

      /**
       * 
       */
      this.cover.addEventListener("click", () => {
        this.parent.deactivateControls();
        this.evaluator.setVariable(this.activoStr, 1);
        this.evaluator.setVariable(this.activeStr, 1);
        this.parent.update();

        let pos = this.evaluator.eval(this.kbexp);

        if (this.activeIfValue) {
          this.parent.keyboard.show(
            this,
            this.kblayout, 
            pos[0][0] || 0,
            pos[0][1] || 0,
            this.id, 
            this.field, 
            this.onlyText
          );
        }
      });
    }
  }

  descartesJS.TextField = TextField;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let parser;
  let evaluator;
  let tempInd;
  let diff;
  let rest;
  let closeBracket;
  let tmpText;
  let pos;
  let ignoreSquareBracket;
  let charAt;
  let int_color;

  class Menu extends descartesJS.Control {
    /**
     * Descartes menu control
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the menu control
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);

      parser = this.parser;
      evaluator = this.evaluator;

      this.label_color = this.label_color || new descartesJS.Color("e0e4e8", evaluator);
      this.label_text_color = this.label_text_color || new descartesJS.Color("000000", evaluator);

      this.options = values.options || "";

      // the evaluation of the control
      this.ok = 0;

      // tabular index
      this.tabindex = ++parent.tabindex;

      // if the answer exist
      if (this.answer) {
        // the answer is encrypted
        if ((/^krypto_/).test(this.answer)) {
          this.answer = (new descartesJS.Krypto()).decode(this.answer.slice(7));
        }
        this.answer = parseInt(this.answer.split(",")[0].replace("[", "")) || 0;
      }

      this.evaluator.setFunction(this.id + ".setOptions", setOptions);

      const self = this;

      /**
       * Auxiliary function to set the options to the menu
       */
      function setOptions(options) {
        // if \, is in the options, replace it with &comma;
        // options are separated using the comma as separator
        self.options = options.replace(/\\,/g, "&comma;").split(",");
        self.menuOptions = [];
        self.strVal = [];

        let splitOption;

        // parse the options
        for (let i=0, l=self.options.length; i<l; i++) {
          // split the options if has values with square brackets (option[value])
          splitOption = self.customSplit(self.options[i]);

          // if divide the option only has a value, then are not specifying its value and take the order in which it appears
          if (splitOption.length == 1) {
            self.menuOptions.push( splitOption[0] );
            self.strVal.push( ""+i );
          }
          // if divide the option has two values, then has a value specified
          else if (splitOption.length == 2) {
            self.menuOptions.push( splitOption[0] );

            // if the value is an empty string, then assign the order value
            if (splitOption[1] == "") {
              self.strVal.push( ""+i );
            }
            // if not, then use the specified value
            else {
              self.strVal.push(splitOption[1]);
            }
          }
        }

        for (let i=0, l=self.menuOptions.length; i<l; i++) {
          // is an expression
          if ((/^\[.*\]$/).test(self.menuOptions[i]) ) {
            self.menuOptions[i] = parser.parse( self.menuOptions[i].slice(1, -1) );
          }
          // is a string
          else {
            self.menuOptions[i] = parser.parse( `'${self.menuOptions[i]}'` );
          }
        }

        // parse the option values
        for (let i=0, l=self.strVal.length; i<l; i++) {
          if ((/^\[.*\]$/).test(self.strVal[i]) ) {
            self.strVal[i] = parser.parse( self.strVal[i].slice(1, -1) );
          }
          else {
            self.strVal[i] = parser.parse( self.strVal[i] );
          }
        }

        // remove all the previous options
        self.select.innerHTML = "";

        // add the options to the menu
        let opt;
        for (let menuOptions_i of self.menuOptions) {
          opt = self.select.appendChild( descartesJS.newHTML("option") );
          opt.innerHTML = evaluator.eval(menuOptions_i);
        }

        return 0;
      }

      // control container
      this.containerControl = descartesJS.newHTML("div", {
        class : "DescartesMenuContainer",
        id    : this.id,
      });

      // the label
      this.label = descartesJS.newHTML("canvas", {
        class : "DescartesMenuLabel",
      });
      this.label_ctx = this.label.getContext("2d");
      this.ratio = parent.ratio;

      // the menu
      this.select = descartesJS.newHTML("select", {
        id       : this.id + "_menuSelect",
        class    : "DescartesMenuSelect",
        tabindex : this.tabindex,
      });
      // the text field
      this.field = descartesJS.newHTML("input", {
        type     : "text",
        id       : this.id + "_menuField",
        class    : "DescartesMenuField",
        tabindex : this.tabindex,
      });

      setOptions(this.options);


      // add the elements to the container
      this.containerControl.appendChild(this.label);
      this.containerControl.appendChild(this.select);

      // if visible then show the text field
      if (this.visible) {
        this.containerControl.appendChild(this.field);
      }

      this.cover = descartesJS.newHTML("div", {
        class : "TextfieldCover"
      });
      if ( (this.keyboard) && (this.visible) ) {
        this.containerControl.appendChild(this.cover);
      }

      this.addControlContainer(this.containerControl);

      // register the mouse and touch events
      this.addEvents();

      // init the menu parameters
      this.init();
    }

    /**
     * Init the menu
     */
    init(noupdate) {
      evaluator = this.evaluator;

      // find the font size of the text field
      this.fieldFontSize = (evaluator.eval(this.font_size)>0) ? evaluator.eval(this.font_size) : descartesJS.getFieldFontSize(this.h);

      //new
      this.text_object = new descartesJS.TextObject({
        parent : {
          decimal_symbol : this.parent.decimal_symbol
        },
        evaluator : evaluator,
        decimals : this.decimals,
        fixed: false,
        align: "left",
        anchor: "center_center",
        width: this.parser.parse("0"),
        font_size: this.parser.parse(""+ this.fieldFontSize),
        font_family: this.font_family,
        italics: this.italics,
        bold: this.bold,
      }, this.name);

      let minchw = 0;
      let indMinTFw = 0;
      let minTFw = 0;
      let mow;
      this.value = (noupdate) ? this.value : evaluator.eval(this.valueExpr);
      this.idxVal = this.getIndex(this.value);

      // find the widest choice to set the menu width
      for (let i=0, l=this.menuOptions.length; i<l; i++) {
        mow = parseInt( descartesJS.getTextWidth( ""+evaluator.eval(this.menuOptions[i]), `${this.fieldFontSize}px ${descartesJS.sansserif_font}` ) );
        if (mow > minchw) {
          minchw = mow;
          indMinTFw = i;
        }
      }

      minchw += 25;
      minTFw = parseInt( descartesJS.getTextWidth( this.formatValue(evaluator.eval(this.strVal[indMinTFw])), `${this.fieldFontSize}px ${descartesJS.sansserif_font}` )  )+ 7;

      let labelWidth = this.text_object.getTextMetrics(this.label_ctx).w;
      if (labelWidth > 0) {
        labelWidth = parseInt(labelWidth) + parseInt(this.fieldFontSize);
      }

      let fieldWidth = minTFw;

      if (!this.visible) {
        fieldWidth = 0;
      }
      let chw = this.w - fieldWidth - labelWidth;
      while ((chw < minchw) && (labelWidth > 0)) {
        labelWidth--;
        chw++;
      }
      while ((chw < minchw) && (fieldWidth > 0)) {
        fieldWidth--;
        chw++;
      }
      while ((labelWidth+chw+fieldWidth+1) < this.w) {
        chw++;
        fieldWidth++;
      }
      let TFx = labelWidth + chw;
      fieldWidth = this.w - TFx;

      let fieldValue = this.formatValue( evaluator.eval(this.strVal[this.idxVal]) );

      this.containerControl.setAttribute("style", `width:${this.w}px;height:${this.h}px;left:${this.x}px;top:${this.y}px;z-index:${this.zIndex};color:${this.colorInt.getColor()};--r:${fieldWidth}px;`);

      this.label.setAttribute("style", `font-size:${this.fieldFontSize}px;width:${labelWidth}px;height:${this.h}px;line-height:${this.h}px;background-color:${this.label_color.getColor()};color:${this.label_text_color.getColor()};`);
      this.label.width = labelWidth*this.ratio;
      this.label.height = this.h*this.ratio;

      this.field.value = fieldValue;
      this.field.setAttribute("style", `font-size:${this.fieldFontSize}px;width:${fieldWidth}px;height:${this.h}px;left:${TFx}px;`);
      this.cover.setAttribute("style", `width:${fieldWidth}px;height:${this.h}px;left:${TFx}px;`);

      this.select.setAttribute("style", `text-align:left;font-size:${this.fieldFontSize}px;width:${chw}px;height:${this.h}px;left:${labelWidth}px;`);
      this.select.selectedIndex = this.idxVal;

      // register the control value
      evaluator.setVariable(this.id, parseFloat(fieldValue.replace(this.parent.decimal_symbol, ".")));

      this.update();
    }

    /**
     * Update the menu
     */
    update() {
      evaluator = this.evaluator;

      // check if the control is active and visible
      this.activeIfValue = (evaluator.eval(this.activeif) > 0);
      this.drawIfValue   = (evaluator.eval(this.drawif) > 0);

      // enable or disable the control
      this.field.disabled  = (this.activeIfValue) ? false : true;
      this.select.disabled = (this.activeIfValue) ? false : true;

      // hide or show the menu control
      if (this.drawIfValue) {
        this.containerControl.style.display = "block";
      } else {
        this.click = false;
        this.containerControl.style.display = "none";
      }

      if ( !(this.parent.animation.playing) || (document.activeElement != this.select) ) {
        for (let i=0, l=this.menuOptions.length; i<l; i++) {
          this.select.options[i].innerHTML = (""+(evaluator.eval( this.menuOptions[i] ) || "")).replace(/\\u002C/g, ",");
        }

        // update the value of the menu
        this.value = evaluator.getVariable(this.id);

        if (isNaN(this.value)) {
          this.value = 0;
        }
        this.field.value = this.formatValue(this.value);

        // register the control value
        evaluator.setVariable(this.id, parseFloat(this.value));
        this.select.selectedIndex = parseFloat(this.getIndex(this.value));
      }

      this.ok = (this.value == this.answer) ? 1 : 0;
      this.evaluator.setVariable(this.id+".ok", this.ok);

      // update the position and size
      this.updatePositionAndSize();

      //
      this.label_ctx.setTransform(this.ratio, 0, 0, this.ratio, 0, 0);

      this.label_ctx.clearRect(0, 0, this.label.width, this.label.height);

      int_color = this.label_color.getColor();
      if (int_color && (/CanvasGradient|CanvasPattern/).test(int_color.constructor.name)) {
        this.label_ctx.fillStyle = int_color;
        this.label_ctx.fillRect(0,0,this.label_ctx.canvas.width,this.label_ctx.canvas.height);
      }

      if (this.text_object.getTextMetrics(this.label_ctx).w > this.label.width/this.ratio) {
        this.text_object.anchor = "center_left";
        this.text_object.draw(this.label_ctx, this.label_text_color.getColor(), 5, this.label.height/this.ratio/2); 
      }
      else {
        this.text_object.anchor = "center_center";
        this.text_object.draw(this.label_ctx, this.label_text_color.getColor(), this.label.width/this.ratio/2, this.label.height/this.ratio/2);
      }
      this.label_ctx.setTransform(1, 0, 0, 1, 0, 0);
    }

    /**
     *
     */
    customSplit(options) {
      closeBracket = false;
      tmpText = "";
      pos = 0;
      ignoreSquareBracket = -1;

      while (pos < options.length) {
        charAt = options[pos];

        // find a open square bracket
        if (charAt == "[") {
          if ( (ignoreSquareBracket == -1) && ((closeBracket) || (tmpText != "")) ) {
            tmpText += "¦";
          }
          ignoreSquareBracket++;
        }

        // if find a close square bracket add the string +'
        else if (charAt == "]") {
          if (ignoreSquareBracket == 0) {
            closeBracket = true;
            ignoreSquareBracket--;
          }
          else if (ignoreSquareBracket > 0) {
            ignoreSquareBracket--;
          }
        }

        tmpText += charAt;

        pos++;
      }

      return tmpText.split("¦");
    }

    /**
     * Get the selected index
     * @param {String} val the value to find the index
     * @return {Number} return the index associated to the value
     */
    getIndex(val) {
      val = parseFloat( (""+val).replace(this.parent.decimal_symbol, ".") );
      tempInd = -1;
      diff = Infinity;

      for (let i=0, l=this.strVal.length; i<l; i++) {
        rest = Math.abs( val - parseFloat( this.evaluator.eval(this.strVal[i])) );

        if (rest <= diff) {
          diff = rest;
          tempInd = i;
        }
      }

      if (this.select.options[this.select.selectedIndex]) {
        this.evaluator.setVariable(this.id+".txt", this.select.options[this.select.selectedIndex].text);
      }

      return tempInd;
    }

    /**
     * Change the menu value
     */
    changeValue(value, keyboard) {
      if (this.activeIfValue) {
        // register the control value
        if (keyboard) {
          this.idxVal = this.getIndex(value);
          this.value = this.evaluator.eval( this.strVal[this.idxVal] );
          this.field.value = this.formatValue(this.idxVal);
          this.select.selectedIndex = this.idxVal;
        }

        this.evaluator.setVariable(this.id, this.value);

        this.updateAndExecAction();
      }
    }

    /**
     * Register the mouse and touch events
     */
    addEvents() {
      const self = this;

      self.label.addEventListener("touchstart", descartesJS.preventDefault)
      self.label.addEventListener("mousedown",  descartesJS.preventDefault)

      /**
       *
       * @param {Event} evt
       * @private
       */
      function onChangeSelect(evt) {
        self.value = self.evaluator.eval( self.strVal[this.selectedIndex] );
        self.field.value = self.formatValue(self.value);
        self.evaluator.setVariable(self.id, self.field.value);

        self.changeValue();

        descartesJS.preventDefault(evt);
      }
      self.select.addEventListener("change", onChangeSelect);

      /**
       *
       */
      self.field.addEventListener("keydown", (evt) => {
        // responds to enter
        if (evt.keyCode == 13) {
          self.idxVal = self.getIndex(self.field.value);

          self.value = self.evaluator.eval( self.strVal[self.idxVal] );
          self.field.value = self.formatValue(self.idxVal);
          self.select.selectedIndex = self.idxVal;

          self.changeValue();
        }
      });

      /**
       *
       * @private
       */
      self.field.addEventListener("blur", () => {
        if (self.drawIfValue) {
          self.changeValue(self.field.value, true);
        }
      });

      /*
      * Prevent an error with the focus of a text field
      */
      self.field.addEventListener("click", () => {
        self.field.focus();
      });

      /**
       * 
       */
      self.cover.addEventListener("click", () => {
        let pos = self.evaluator.eval(self.kbexp);

        if (self.activeIfValue) {
          self.parent.keyboard.show(
            self,
            self.kblayout, 
            pos[0][0] || 0,
            pos[0][1] || 0,
            self.id, 
            self.field, 
            self.onlyText
          );
        }
      });
    }
  }

  descartesJS.Menu = Menu;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  const HORIZONTAL = "h";
  const VERTICAL = "v";

  let evaluator;
  let ctx;
  let tmpH;
  let tmpW;
  let desp;
  let tmpPos;
  let newValue;
  let limInf;
  let limSup;
  let min;
  let max;

  class Scrollbar extends descartesJS.ScrollbarSliderBase {
    /**
     * Descartes scrollbar control
     * @param {DescartesApp} parent the Descartes application
     * @param {Object} values the values of the scrollbar control
     */
    constructor(parent, values) {
      super(parent, values);

      this.container.className = "DescartesScrollbarContainer";
      this.field.className = "DescartesScrollbarField";
      this.label.className = "DescartesScrollbarLabel";

      if ((typeof this.incr) == "object") {
        this.incr_exp = this.incr;
      }
      else {
        this.incr_exp = parent.evaluator.parse(this.incr);
      }

      this.init();
    }

    /**
     * Create and append the interactive DOM elements specific to the scrollbar
     * @protected
     */
    _addInteractiveElements() {
      this.canvas = descartesJS.newHTML("canvas");
      this.divUp = descartesJS.newHTML("div", {
        class: "DescartesCatcher up"
      });
      this.divDown = descartesJS.newHTML("div", {
        class: "DescartesCatcher down"
      });
      this.handler = descartesJS.newHTML("div", {
        class: "DescartesCatcher manipulator"
      });

      this.container.appendChild(this.canvas);
      this.container.appendChild(this.divUp);
      this.container.appendChild(this.divDown);
      this.container.appendChild(this.handler);
    }

    /**
     * Update the step increment based on decimals and [min, max] range
     * @private
     */
    _updateIncrement() {
      evaluator = this.evaluator;

      // If decimals is 0 use integer steps of 1; otherwise divide [min, max] into 100 steps
      if (evaluator.eval(this.decimals) == 0) {
        this.incr = 1;
      }
      else {
        this.incr = (evaluator.eval(this.max) - evaluator.eval(this.min)) / 100;
      }
    }

    /**
     * Init the scrollbar
     */
    init() {
      this._updateIncrement();
      super.init();
    }

    /**
     * Update the scrollbar
     */
    update() {
      this._updateIncrement();
      super.update();
    }

    /**
     * Init the scroll layout configuration
     * @param {String} fieldValue formatted initial value for layout sizing
     */
    initializeLayout(fieldValue) {
      super.initializeLayout(fieldValue);

      // VERTICAL: min is at the bottom (limInf) and max is at the top (limSup), so limSup < limInf in screen Y
      if (this.orientation == VERTICAL) {
        this.upWidth = this.downW = this.w;
        this.upHeight = this.downH = this.w;
        this.upX = 0;
        this.upY = this.canvasY;
        this.downX = 0;
        this.downY = this.canvasY + this.canvasHeight - this.downH;
        this.handlerW = this.w;
        this.handlerH = Math.max(15, ((this.canvasHeight - this.upHeight - this.downH) > this.w * 2) ? this.w : parseInt((this.canvasHeight - this.upHeight - this.downH) / 10));
        this.limInf = this.canvasY + this.canvasHeight - this.downH - this.handlerH;
        this.limSup = this.canvasY + this.upHeight;
      }
      // HORIZONTAL: min is on the left (limInf) and max is on the right (limSup)
      else {
        this.upWidth = this.downW = this.h;
        this.upHeight = this.downH = this.h;
        this.upX = this.canvasX + this.canvasWidth - this.upWidth;
        this.upY = 0;
        this.downX = this.canvasX;
        this.downY = 0;
        this.handlerW = Math.max(15, ((this.canvasWidth - this.upWidth - this.downW) > this.h * 2) ? this.h : parseInt((this.canvasWidth - this.upWidth - this.downW) / 10));
        this.handlerH = this.h;
        this.limInf = this.canvasX + this.downW;
        this.limSup = this.canvasX + this.canvasWidth - this.upWidth - this.handlerW;
      }

      this.canvas.setAttribute("width", this.w + "px");
      this.canvas.setAttribute("height", this.h + "px");
      this.canvas.setAttribute("style", "position:absolute;left:0;top:0;");
      this.ctx = this.canvas.getContext("2d");
      this.ctx.imageSmoothingEnabled = false;

      this.divUp.setAttribute("style", `width:${this.upWidth}px;height:${this.upHeight}px;left:${this.upX}px;top:${this.upY}px;`);
      this.divDown.setAttribute("style", `width:${this.downW}px;height:${this.downH}px;left:${this.downX}px;top:${this.downY}px;`);
      this.handler.setAttribute("style", `width:${this.handlerW}px;height:${this.handlerH}px;left:${(this.orientation == VERTICAL) ? 0 : this.limInf}px;top:${(this.orientation == VERTICAL) ? this.limInf : 0}px;`);
    }

    /**
     * Draw the scrollbar track, buttons, and thumb handler
     */
    draw() {
      ctx = this.ctx;

      tmpW = Math.floor(this.w);
      tmpH = Math.floor(this.h);

      ctx.clearRect(0, 0, tmpW, tmpH);

      // Background color
      ctx.fillStyle = this.color.getColor();
      ctx.fillRect(0, 0, tmpW, tmpH);

      // Horizontal
      if (this.orientation == HORIZONTAL) {
        // External border
        ctx.lineWidth = 1;
        ctx.strokeStyle = "rgba(0,0,0,0.3)";
        ctx.strokeRect(this.canvasX + 0.5, 0.5, this.canvasWidth - 1, this.h - 1);

        // Button arrows (left = decrease, right = increase)
        ctx.beginPath();
        ctx.lineWidth = Math.ceil((12 * this.upWidth) / 100) || 1;
        ctx.strokeStyle = this.colorInt.getColor();

        ctx.moveTo(this.downX + (62.215 * this.upWidth) / 100, (20 * this.downH) / 100);
        ctx.lineTo(this.downX + (32.449 * this.upWidth) / 100, this.downH / 2);
        ctx.lineTo(this.downX + (62.215 * this.upWidth) / 100, (80 * this.downH) / 100);

        ctx.moveTo(this.upX + (32.449 * this.upWidth) / 100, (20 * this.downH) / 100);
        ctx.lineTo(this.upX + (62.215 * this.upWidth) / 100, this.downH / 2);
        ctx.lineTo(this.upX + (32.449 * this.upWidth) / 100, (80 * this.downH) / 100);

        ctx.stroke();

        // Scroll thumb handler
        tmpPos = Math.floor(this.pos);
        desp = Math.ceil(tmpH / 10) || 1;
        ctx.fillStyle = this.colorInt.getColor();
        ctx.fillRect(tmpPos + 0.5, desp, Math.floor(this.handlerW), tmpH - (desp * 2));
      }
      // Vertical
      else {
        // External border
        ctx.lineWidth = 1;
        ctx.strokeStyle = "rgba(0,0,0,0.3)";
        ctx.strokeRect(0.5, this.canvasY + 0.5, this.w - 1, this.canvasHeight - 1);

        // Button arrows (top = increase, bottom = decrease)
        ctx.beginPath();
        ctx.lineWidth = Math.ceil((12 * this.upWidth) / 100) || 1;
        ctx.strokeStyle = this.colorInt.getColor();

        const downBottom = this.downY + this.downH;
        ctx.moveTo((20 * this.upWidth) / 100, downBottom - (70 * this.downH) / 100);
        ctx.lineTo((50 * this.upWidth) / 100, downBottom - (40.237 * this.downH) / 100);
        ctx.lineTo((80 * this.upWidth) / 100, downBottom - (70 * this.downH) / 100);

        ctx.moveTo((20 * this.upWidth) / 100, this.upY + (70 * this.downH) / 100);
        ctx.lineTo((50 * this.upWidth) / 100, this.upY + (40.237 * this.downH) / 100);
        ctx.lineTo((80 * this.upWidth) / 100, this.upY + (70 * this.downH) / 100);

        ctx.stroke();

        // Scroll thumb handler
        tmpPos = Math.floor(this.pos);
        desp = Math.ceil(tmpW / 10) || 1;
        ctx.fillStyle = this.colorInt.getColor();
        ctx.fillRect(desp, tmpPos + 0.5, tmpW - (desp * 2), Math.floor(this.handlerH));
      }

      // Inactive overlay shade
      if (!this.activeIfValue) {
        ctx.fillStyle = "rgba(255,255,255,0.5)";
        ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
      }
    }

    /**
     * Update the position of the scroll handler given the current value
     */
    updateControlPosition() {
      evaluator = this.evaluator;
      limInf = this.limInf;
      limSup = this.limSup;
      min = evaluator.eval(this.min);
      max = evaluator.eval(this.max);

      if (max - min == 0) {
        this.pos = limInf;
      }
      else {
        this.pos = (((this.value - min) * (limSup - limInf)) / (max - min)) + limInf;
      }

      this.handler.style[(this.orientation == HORIZONTAL) ? "left" : "top"] = this.pos + "px";
    }

    /**
     * Register pointer events for the track, thumb handler, and increment/decrement buttons
     * @protected
     */
    _addEvents() {
      const self = this;
      let timer;
      const delay = 350;

      /**
       * Repeat an action continuously while a button or track area is held down
       * @param {Number} delayTime the delay in ms before the next repetition
       * @param {Function} fun the function to execute
       * @param {Boolean} firstTime a flag to indicate whether this is the initial press
       * @param {Number} limit boundary value (min or max) where repetition stops
       * @private
       */
      function repeat(delayTime, fun, firstTime, limit) {
        descartesJS.clearTimeout(timer);

        if ((self.up || self.down || self.canvasClick) && (Math.abs(self.value - limit) > 0.0000001)) {
          fun.call(self);
          delayTime = (firstTime) ? delayTime : 30;
          timer = descartesJS.setTimeout(function() { repeat(delayTime, fun, false, limit); }, delayTime);
        }
      }

      /**
       * Step by 10% along the track only while the thumb has not reached the pointer position
       * @param {Boolean} isDecrease true when stepping toward min, false when stepping toward max
       * @private
       */
      function stepTrack(isDecrease) {
        if (self.orientation == HORIZONTAL) {
          if (isDecrease && (self.clickPos.x < self.prePos)) {
            self.decrease10();
          }
          else if (!isDecrease && (self.clickPos.x > self.prePos + self.handlerW)) {
            self.increase10();
          }
        }
        else {
          if (isDecrease && (self.clickPos.y > self.prePos + self.handlerH)) {
            self.decrease10();
          }
          else if (!isDecrease && (self.clickPos.y < self.prePos)) {
            self.increase10();
          }
        }
      }

      /**
       * Handle pointerdown on the scrollbar track (page step up/down)
       * @param {PointerEvent} evt
       * @private
       */
      function onPointerDown_canvas(evt) {
        descartesJS.preventDefault(evt);

        self.whichBtn = descartesJS.whichBtn(evt);

        if (evt.isPrimary && (self.whichBtn == "L") && self.activeIfValue) {
          self.clickPos = descartesJS.getCursorPosition(evt, self.container);
          self.canvasClick = true;

          if (self.orientation == HORIZONTAL) {
            if (self.clickPos.x < self.prePos) {
              repeat(delay, () => stepTrack(true), true, self.minimo);
            }
            else {
              repeat(delay, () => stepTrack(false), true, self.maximo);
            }
          }
          else {
            if (self.clickPos.y > self.prePos) {
              repeat(delay, () => stepTrack(true), true, self.minimo);
            }
            else {
              repeat(delay, () => stepTrack(false), true, self.maximo);
            }
          }
        }
      }

      /**
       * Stop track repetition on pointerup or pointercancel
       * @param {PointerEvent} evt
       * @private
       */
      function onPointerUp_canvas(evt) {
        if (self.canvasClick) {
          self.canvasClick = false;
          descartesJS.clearTimeout(timer);
        }
      }

      /**
       * Stop track repetition when the pointer leaves the track canvas
       * @param {PointerEvent} evt
       * @private
       */
      function onPointerOut_canvas(evt) {
        if (self.canvasClick) {
          self.canvasClick = false;
          descartesJS.clearTimeout(timer);
          descartesJS.preventDefault(evt);
        }
      }

      self.canvas.addEventListener("pointerdown", onPointerDown_canvas);
      self.canvas.addEventListener("pointerout", onPointerOut_canvas);
      window.addEventListener("pointerup", onPointerUp_canvas);
      window.addEventListener("pointercancel", onPointerUp_canvas);

      /**
       * Start dragging the scrollbar thumb handler
       * @param {PointerEvent} evt
       * @private
       */
      function onPointerDown_scrollHandler(evt) {
        if (evt.isPrimary && self.activeIfValue && (descartesJS.whichBtn(evt) == "L")) {
          descartesJS.preventDefault(evt);

          self.scrollClick = true;
          self.initPos = descartesJS.getCursorPosition(evt, self.container);

          self.handler.setPointerCapture(evt.pointerId);

          self.handler.addEventListener("pointermove", onPointerMove_scrollHandler);
          self.handler.addEventListener("pointerup", onPointerUp_scrollHandler);
          self.handler.addEventListener("pointercancel", onPointerUp_scrollHandler);
        }
      }

      /**
       * Update thumb position and value while dragging
       * @param {PointerEvent} evt
       * @private
       */
      function onPointerMove_scrollHandler(evt) {
        if (!self.scrollClick) {
          return;
        }

        descartesJS.preventDefault(evt);

        let newPos = descartesJS.getCursorPosition(evt, self.container);
        if (!newPos) {
          return;
        }

        // Horizontal: clamped between [limInf, limSup]
        if (self.orientation == HORIZONTAL) {
          self.pos = self.prePos - (self.initPos.x - newPos.x);
          if (self.pos < self.limInf) {
            self.pos = self.limInf;
          }
          if (self.pos > self.limSup) {
            self.pos = self.limSup;
          }

          self.handler.style.left = self.pos + "px";
        }
        // Vertical: limSup (top) < limInf (bottom)
        else {
          self.pos = self.prePos - (self.initPos.y - newPos.y);
          if (self.pos > self.limInf) {
            self.pos = self.limInf;
          }
          if (self.pos < self.limSup) {
            self.pos = self.limSup;
          }

          self.handler.style.top = self.pos + "px";
        }

        self.changeValueMovement();
      }

      /**
       * Finish dragging the thumb handler and release pointer capture
       * @param {PointerEvent} evt
       * @private
       */
      function onPointerUp_scrollHandler(evt) {
        descartesJS.preventDefault(evt);

        self.scrollClick = false;
        self.prePos = self.pos;

        if (self.handler.hasPointerCapture(evt.pointerId)) {
          self.handler.releasePointerCapture(evt.pointerId);
        }

        self.handler.removeEventListener("pointermove", onPointerMove_scrollHandler);
        self.handler.removeEventListener("pointerup", onPointerUp_scrollHandler);
        self.handler.removeEventListener("pointercancel", onPointerUp_scrollHandler);
      }
      self.handler.addEventListener("pointerdown", onPointerDown_scrollHandler);

      /**
       * Start incrementing when the up/right button is pressed
       * @param {PointerEvent} evt
       * @private
       */
      function onPointerDown_UpButton(evt) {
        if (evt.isPrimary && self.activeIfValue && (descartesJS.whichBtn(evt) == "L")) {
          descartesJS.preventDefault(evt);
          self.up = true;
          repeat(delay, self.increase, true, self.maximo);
        }
      }

      /**
       * Start decrementing when the down/left button is pressed
       * @param {PointerEvent} evt
       * @private
       */
      function onPointerDown_DownButton(evt) {
        if (evt.isPrimary && self.activeIfValue && (descartesJS.whichBtn(evt) == "L")) {
          descartesJS.preventDefault(evt);
          self.down = true;
          repeat(delay, self.decrease, true, self.minimo);
        }
      }

      /**
       * Stop button repetition on pointerup or pointercancel
       * @param {PointerEvent} evt
       * @private
       */
      function onPointerUp_Buttons(evt) {
        if (self.up || self.down) {
          self.up = false;
          self.down = false;
          descartesJS.clearTimeout(timer);
          self.draw();
        }
      }

      /**
       * Stop incrementing when the pointer leaves the up/right button
       * @param {PointerEvent} evt
       * @private
       */
      function onPointerOut_UpButton(evt) {
        if (self.up) {
          self.up = false;
          descartesJS.clearTimeout(timer);
          descartesJS.preventDefault(evt);
        }
      }

      /**
       * Stop decrementing when the pointer leaves the down/left button
       * @param {PointerEvent} evt
       * @private
       */
      function onPointerOut_DownButton(evt) {
        if (self.down) {
          self.down = false;
          descartesJS.clearTimeout(timer);
          descartesJS.preventDefault(evt);
        }
      }

      /**
       * Cancel any ongoing button or track repetition if the tab loses visibility
       * @private
       */
      function onVisibilityChange() {
        if (document.hidden) {
          self.up = false;
          self.down = false;
          self.canvasClick = false;
          descartesJS.clearTimeout(timer);
        }
      }

      self.divUp.addEventListener("pointerdown", onPointerDown_UpButton);
      self.divDown.addEventListener("pointerdown", onPointerDown_DownButton);
      self.divUp.addEventListener("pointerout", onPointerOut_UpButton);
      self.divDown.addEventListener("pointerout", onPointerOut_DownButton);
      window.addEventListener("pointerup", onPointerUp_Buttons);
      window.addEventListener("pointercancel", onPointerUp_Buttons);
      document.addEventListener("visibilitychange", onVisibilityChange);
    }

    // Scrollbar specific methods

    /**
     * Increase the value of the scrollbar by one increment
     */
    increase() {
      this.changeValue(parseFloat(this.value) + this.incr);
    }

    /**
     * Decrease the value of the scrollbar by one increment
     */
    decrease() {
      this.changeValue(parseFloat(this.value) - this.incr);
    }

    /**
     * Increase the value of the scrollbar by 10% of the [min, max] range
     */
    increase10() {
      this.changeValue(parseFloat(this.value) + (this.evaluator.eval(this.max) - this.evaluator.eval(this.min)) / 10);
    }

    /**
     * Decrease the value of the scrollbar by 10% of the [min, max] range
     */
    decrease10() {
      this.changeValue(parseFloat(this.value) - (this.evaluator.eval(this.max) - this.evaluator.eval(this.min)) / 10);
    }

    /**
     * Update the scrollbar value from the current thumb position during a drag
     */
    changeValueMovement() {
      const self = this;
      evaluator = self.evaluator;
      limInf = self.limInf;
      limSup = self.limSup;
      min = evaluator.eval(self.min);
      max = evaluator.eval(self.max);

      if (limSup - limInf == 0) {
        newValue = min;
      }
      else {
        newValue = (((self.pos - limInf) * (max - min)) / (limSup - limInf)) + min;
      }

      newValue = self.validateValue(newValue);

      if (newValue != self.value) {
        self.value = newValue;
        self.field.value = self.formatValue(newValue);
        evaluator.setVariable(self.id, self.value);
        self.parent.updateControls();
        self.actionExec.execute();
        self.parent.update();
      }
    }
  }

  descartesJS.Scrollbar = Scrollbar;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  const VERTICAL = "v";
  const text_sep = 4;

  let evaluator;
  let newValue;
  let min;
  let max;
  let currentValue;

  class Slider extends descartesJS.ScrollbarSliderBase {
    /**
     * Descartes slider control
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the slider control
     */
    constructor(parent, values) {
      super(parent, values);

      // store the visible value in the displayValue variable
      this.displayValue = this.visible;
      this.visible = false;
      this.container.className = "DescartesSliderContainer";
      this.field.className = "DescartesSliderField";
      this.label.className = "DescartesSliderLabel";

      if ((typeof this.incr) == "object") {
        this.incr_exp = this.incr;
      }
      else {
        this.incr_exp = parent.evaluator.parse(this.incr);
      }

      this.init();
    }

    /**
     * 
     */
    _addInteractiveElements() {
      this.sliderCtr = descartesJS.newHTML("input", {
        type: "range",
        id: this.id + "_range",
        min: 0,
        max: 100,
        step: "any",
        class: "DescartesRange",
      });

      this.valueOutput = descartesJS.newHTML("div", {
        class: "range_output"
      });

      this.container.appendChild(this.sliderCtr);
      this.container.appendChild(this.valueOutput);
    }
    
    /**
     * Init the slider
     */
    init() {
      this.incr = this.evaluator.eval(this.incr_exp);

      super.init();
    }

    /**
     * Update the slider
     */
    update() {
      this.incr = this.evaluator.eval(this.incr_exp);

      // enable or disable the control
      this.sliderCtr.disabled = !this.activeIfValue;
      this.sliderCtr.style.filter = (this.activeIfValue) ? "" : "grayscale(60%)";

      super.update();

      this.valueOutput.textContent = this.field.value;

      currentValue = this.sliderCtr.value;
      min = this.sliderCtr.min ? this.sliderCtr.min : 0;
      max = this.sliderCtr.max ? this.sliderCtr.max : 100;
      newValue = Number(((currentValue - min) * 100) / (max - min));

      // only show the value when displayValue is true, i.e. visible is true
      if (this.displayValue) {
        if (this.orientation == VERTICAL) {
          this.valueOutput.style = `top:${this.fieldHeight + this.canvasWidth/2 + ((this.canvasHeight-this.canvasWidth) * (newValue/100))}px;${(this.x < this.parent.width/2) ? "left" : "right"}:${this.w + text_sep}px;transform:translate(0,-50%)`;
        }
        else {
          this.valueOutput.style = `left:${this.labelWidth + this.canvasHeight/2 + ((this.canvasWidth-this.canvasHeight) * (newValue/100))}px;${(this.y < this.parent.height/2) ? "top" : "bottom"}:${this.canvasHeight + text_sep}px;transform:translate(-50%,0)`;
        }
      }
      else {
        this.valueOutput.style = "display:none;"
      }
    }

    /**
     * Init the slider configuration
     */
    initializeLayout(fieldValue) {
      super.initializeLayout(fieldValue);

      // VERTICAL
      if (this.orientation == VERTICAL) {
        this.sliderCtr.setAttribute("dir", "V");
        this.valueOutput.setAttribute("dir", "V");
        this.sliderCtr.style = `top:50%px;width:${this.canvasHeight}px;height:${this.canvasWidth}px;;--thumb_size:${this.canvasWidth}px;--track_size:${parseInt(this.canvasWidth / 3)}px;`;
      }
      // HORIZONTAL
      else {
        this.sliderCtr.setAttribute("dir", "H");
        this.valueOutput.setAttribute("dir", "H");
        this.sliderCtr.style = `left:${this.canvasX}px;top:0;width:${this.canvasWidth}px;height:${this.canvasHeight}px;--thumb_size:${this.canvasHeight}px;--track_size:${parseInt(this.canvasHeight / 3)}px;`;
      }
    }

    /**
     * Draw the slider
     */
    draw() {
      // track color
      this.sliderCtr.style.setProperty("--track_color", this.color.getColor());

      // thumb color
      this.sliderCtr.style.setProperty("--thumb_color", this.colorInt.getColor());

      //
      this.sliderCtr.value = this.pos;
    }

    /**
     * Change the position of the slider handler give the value
     */
    updateControlPosition() {
      evaluator = this.evaluator;
      min = evaluator.eval(this.min);
      max = evaluator.eval(this.max);

      if (max - min == 0) {
        this.pos = 0;
      }
      else {
        this.pos = ((this.value - min) * 100) / (max - min);
      }
    }

    /**
     * Register the mouse and touch events
     */
    _addEvents() {
      /**
       * 
       */
      this.sliderCtr.addEventListener("input", (evt) => {
        if (this.activeIfValue) {
          this.pos = evt.target.value;
          this.changeValueForSliderMovement();
        }
      });
    }

    /**
     * 
     */
    changeValueForSliderMovement() {
      evaluator = this.evaluator;
      min = evaluator.eval(this.min);
      max = evaluator.eval(this.max);
      
      newValue = (((this.pos / 100) * (max - min))) + min;
      
      newValue = this.validateValue(newValue);

      // change the value if really need a change
      if (newValue != this.value) {
        this.value = newValue;
        this.field.value = this.formatValue(newValue);
        evaluator.setVariable(this.id, this.value);
        this.parent.updateControls();
        this.actionExec.execute();
        this.parent.update();
      }
    }
  }

  descartesJS.Slider = Slider;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let evaluator;
  let tmpFile;
  let drawif;

  class Audio extends descartesJS.Control {
    /**
     * Descartes audio control
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the audio control
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);

      this.controls = values.controls || true;
      this.file = values.file || "";
      this.oldDrawIf = 0;

      // the audio position and size
      let expr = this.evaluator.eval(this.expresion);
      let cond = (expr[0].length == 4);
      this.w = (cond) ? expr[0][2] : 200;
      this.h = (cond) ? expr[0][3] : 28;

      this.audio = this.parent.getAudio(this.file);
      this.oldFile = this.file;

      if ((/^\[.*\]$/).test(this.file)) {
        this.file = this.evaluator.parser.parse(this.file.slice(1, -1));
      }
      
      if (this.autoplay) {
        this.audio.setAttribute("autoplay", "autoplay");
        this.audio.play();
      }

      if (this.loop) {
        this.audio.setAttribute("loop", "loop");
      }

      if (this.controls) {
        this.audio.setAttribute("controls", "controls");
      }

      this.audio.setAttribute("style", `position:absolute;width:${this.w}px;left:${this.x}px;top:${this.y}px;z-index:${this.zIndex};`);

      this.addControlContainer(this.audio);

      //
      const self = this;
      self.evaluator.setFunction(self.id + ".play", function() {
        try {
          self.audio.play();
        } catch(e) {}

        return 0;
      });
      self.evaluator.setFunction(self.id + ".pause", function() {
        try {
          self.audio.pause();
        } catch(e) {}

        return 0;
      });
      self.evaluator.setFunction(self.id + ".stop", function() {
        try {
          self.audio.pause();
          self.audio.currentTime = 0;
        } catch(e) {}

        return 0;
      });
      self.evaluator.setFunction(self.id + ".currentTime", function(time) {
        try {
          self.audio.currentTime = parseFloat(time);
        } catch(e) {}

        return 0;
      });
      self.audio.addEventListener("timeupdate", function() {
        self.evaluator.setVariable(self.id + ".currentTime", self.audio.currentTime);
        self.evaluator.setVariable(self.id + ".playing", (self.audio.paused) ? 0 : 1);
        self.evaluator.setVariable(self.id + ".duration", self.audio.duration);
      });
    }

    /**
     * Init the audio
     */
    init() {
      this.audio.style.left = `${this.x}px`;
      this.audio.style.top  = `${this.y}px`;

      this.update();
    }

    /**
     * Update the audio control
     */
    update() {
      evaluator = this.evaluator;

      // the file name is variable
      if (typeof(this.file) !== "string") {
        tmpFile = evaluator.eval(this.file);
        
        if (this.old !== tmpFile) {
          this.audio.src = this.old = tmpFile;
        }
      }

      drawif = evaluator.eval(this.drawif) > 0;

      // hide or show the audio control
      this.audio.style.display = (drawif) ? "block" : "none";
      if ((!drawif) && (drawif !== this.oldDIF)) {
        this.audio.pause();
      }
      this.oldDIF = drawif;

      // update the position and size
      this.updatePositionAndSize();
    }
  }

  descartesJS.Audio = Audio;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let evaluator;
  let drawif;

  class Video extends descartesJS.Control {
    /**
     * Descartes video control
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the video control
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);
      
      this.controls = values.controls || true;
      this.file = values.file || "";
      this.oldDrawIf = 0;

      evaluator = this.evaluator;

      let expr = evaluator.eval(this.expresion)[0];
      if (expr.length == 4) {
        this.w = expr[2];
        this.h = expr[3];
      } else {
        this.w = null;
        this.h = null;
      }

      let filename = this.file;
      let indexDot = filename.lastIndexOf(".");

      if (indexDot != -1) {
        filename = this.file.slice(0, indexDot);
      }

      this.video = descartesJS.newHTML("video", {
        poster : filename + '.png',
        style  : `position:absolute;overflow:hidden;left:${this.x}px;top:${this.y}px;outline:none;background:rgba(0,0,0,0);`,
      });

      if (this.autoplay) {
        this.video.setAttribute("autoplay", "autoplay");
      }

      if (this.loop) {
        this.video.setAttribute("loop", "loop");
      }

      if (this.controls) {
        this.video.setAttribute("controls", "controls");
      }


      if (this.w) {
        this.video.setAttribute("width",  this.w);
        this.video.setAttribute("height", this.h);
      }

      let source;
      //mp4
      if (this.video.canPlayType("video/mp4")) {
        source = descartesJS.newHTML("source", {
          src  : filename + ".mp4",
          type : "video/mp4",
        });
        this.video.appendChild(source);
      }
      // ogg, ogv
      if (this.video.canPlayType("video/ogg")) {
        source = descartesJS.newHTML("source", {
          src  : filename + ".ogg",
          type : "video/ogg",
        });
        this.video.appendChild(source);

        source = descartesJS.newHTML("source", {
          src  : filename + ".ogv",
          type : "video/ogg",
        });
        this.video.appendChild(source);
      }
      // webm
      if (this.video.canPlayType("video/webm")) {
        source = descartesJS.newHTML("source", {
          src  : filename + ".webm",
          type : "video/webm",
        });
        this.video.appendChild(source);
      }

      this.addControlContainer(this.video);

      //
      evaluator.setFunction(this.id + ".play", () => {
        try {
          this.video.play();
        } catch(e) { return 0; }
        return 0;
      });
      evaluator.setFunction(this.id + ".pause", () => {
        try {
          this.video.pause();
        } catch(e) { return 0; }
        return 0;
      });
      evaluator.setFunction(this.id + ".stop", () => {
        try {
          this.video.pause();
          this.video.currentTime = 0;
        } catch(e) { return 0; }
        return 0;
      });
      evaluator.setFunction(this.id + ".currentTime", (time) => {
        try {
          this.video.currentTime = parseFloat(time);
        } catch(e) { return 0; }
        return 0;
      });
      this.video.addEventListener("timeupdate", () => {
        evaluator.setVariable(this.id + ".currentTime", this.video.currentTime);
      });
    }

    /**
     * Init the video
     */
    init() {
      this.video.style.left = this.x + "px";
      this.video.style.top  = this.y + "px";

      this.update();
    }

    /**
     * Update the video control
     */
    update() {
      evaluator = this.evaluator;
      
      drawif = evaluator.eval(this.drawif) > 0

      // hide or show the video control
      if (drawif) {
        this.video.style.display = "block"
      } else {
        this.video.style.display = "none";

        if (drawif !== this.oldDrawIf) {
          this.video.pause();
        }
      }

      this.oldDrawIf = drawif;

      // update the position and size
      this.updatePositionAndSize();
    }
  }

  descartesJS.Video = Video;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let evaluator;
  let displaceY;
  let newText;

  class TextArea extends descartesJS.Control {
    /**
     * Descartes TextArea control
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the TextArea control
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);

      this.font_family = values.font_family || "sansserif";
      this.style = values.style || ",PLAIN,";
      this.font_size = values.font_size || 12;

      if (typeof(this.font_size !== "number")) {
        this.font_size = this.evaluator.eval(this.font_size);
      }
  
      this.font = this.font_family + this.style + this.font_size;

      // overwrite scroll
      this.evaluator.setVariable(this.id + "._scroll_x", 0);
      this.evaluator.setVariable(this.id + "._scroll_y", 0);

      // always show in the interior region
      this.region = "interior";

      // tabular index
      this.tabindex = ++parent.tabindex;

      // the answer exist
      if (this.answer) {
        // the answer is encrypted
        if ((/^krypto_/).test(this.answer)) {
          this.answer = (new descartesJS.Krypto()).decode(this.answer.slice(7));
        }
      }

      // control container
      this.containerControl = descartesJS.newHTML("div", {
        class      : "DescartesTextAreaContainer",
        id         : this.id,
        spellcheck : "false",
      });

      // the text area
      this.textArea = descartesJS.newHTML("textarea", {
        class      : "DescartesTextArea",
        spellcheck : "false",
      });
      this.textAreaAnswer = descartesJS.newHTML("div", {
        class : "DescartesTextArea",
      });

      // show answer button
      this.showButton = descartesJS.newHTML("div", {
        class : "DJS_Gradient",
      });

      // add the elements to the container
      this.containerControl.appendChild(this.textArea);
      this.containerControl.appendChild(this.textAreaAnswer);
      this.containerControl.appendChild(this.showButton);

      this.cover = descartesJS.newHTML("div", {
        class : "TextfieldCover"
      });
      if (this.keyboard) {
        this.containerControl.appendChild(this.cover);
      }

      this.addControlContainer(this.containerControl);

      this.showAnswer = false;

      this.text = this.text || "";
      this.evaluator.setVariable(this.id, this.text);

      let cursor_pos;
      const self = this;

      this.evaluator.setFunction(this.id + ".insertAtCursor", function(str) {
        cursor_pos = self.textArea.selectionStart + str.length;
        self.textArea.value = self.textArea.value.slice(0, self.textArea.selectionStart) + str + self.textArea.value.slice(self.textArea.selectionEnd);
        self.textArea.selectionStart = self.textArea.selectionEnd = cursor_pos;
        self.textArea.focus();
        return 0;
      });

      this.evaluator.setFunction(this.id + ".update", () => {
        this.update();
      });

      this.evaluator.setFunction(this.id + ".scrollTo", (num) => {
        this.textArea.scrollTop = num;
      });

      // register the mouse and touch events
      this.addEvents();

      this.init();
    }

    /**
     * Init the text area
     */
    init() {
      displaceY = (this.answer) ? 30 : 7;
      evaluator = this.evaluator;

      let newText = this.text.replace(/\\n/g, "\n");

      this.containerControl.setAttribute("style", `width:${this.w}px;height:${this.h}px;left:${this.x}px;top:${this.y}px;z-index:${this.zIndex};`);

      let style_text_area = `width:${this.w-6}px;height:${this.h-displaceY}px;font:${descartesJS.convertFont(this.font)};line-height:${this.font_size}px;`;

      // text area
      this.textArea.setAttribute("style", style_text_area);
      this.textArea.value = newText;

      // text area answer
      this.textAreaAnswer.setAttribute("style", `${style_text_area}display:${(this.showAnswer) ? "block" : "none"};`);
      this.textAreaAnswer.innerHTML = `<span>${this.answer}</span>`;

      // show answer button
      this.showButton.setAttribute("style", `text-align:center;width:20px;height:16px;position:absolute;bottom:4px;right:4px;cursor:pointer;border:1px outset #c0c0c0;display:${(this.answer) ? "block" : "none"};`);
      this.showButton.innerHTML = `<span style="position:relative;top:1px;text-align:center;font:11px ${descartesJS.sansserif_font};">S</span>`;

      this.cover.setAttribute("style", `position:absolute;width:${this.w}px;height:${this.h}px;left:0px;top:0px;`);

      this.update();
    }

    /**
     * Update the text area
     */
    update() {
      evaluator = this.evaluator;
      
      // check if the control is active and visible
      this.activeIfValue = (evaluator.eval(this.activeif) > 0);
      this.drawIfValue   = (evaluator.eval(this.drawif) > 0);

      if (evaluator.getVariable(this.id) !== this.oldValue) {
        this.textArea.value = (evaluator.getVariable(this.id) || "").replace(/\\n/g, "\n");
      }

      newText = (this.textArea.value || "");
      newText = (newText.charAt(newText.length-1) == "\n") ? newText.slice(0, -1) : newText;
      newText = newText.replace(/\n/g, "\\n").replace(/\s/g, " ");

      evaluator.setVariable(this.id, newText);

      this.oldFieldValue = newText;
      this.oldValue = evaluator.getVariable(this.id);

      // enable or disable the control
      (this.activeIfValue) ? this.textArea.removeAttribute("disabled") : this.textArea.setAttribute("disabled", true);

      // hide or show the text field control
      this.containerControl.style.display = (this.drawIfValue) ? "block" : "none";

      this.textArea.style["overflow-x"] = (evaluator.getVariable(this.id + "._scroll_x") > 0) ? "auto" : "unset";
      this.textArea.style["overflow-y"] = (evaluator.getVariable(this.id + "._scroll_y") > 0) ? "auto" : "unset";

      // update the position and size
      this.updatePositionAndSize();
    }

    changeValue(val) {
      this.textArea.value = val;
      this.update();
    }

    /**
     * Register the mouse and touch events
     */
    addEvents() {
      /**
       * @private
       */
      this.showButton.addEventListener("click", (evt) => {
        descartesJS.preventDefault(evt);
        this.showAnswer = !this.showAnswer;
        this.textAreaAnswer.style.display = (this.showAnswer) ? "block" : "none";
        this.showButton.childNodes[0].childNodes[0].textContent = (this.showAnswer) ? "T" : "S";
        this.textArea.blur();
      });

      this.showButton.onmouseup = this.showButton.onmouseout = (evt) => { descartesJS.preventDefault(evt); };
      
      /**
       * 
       */
      this.textArea.addEventListener("blur", () => {
        this.cursorInd = window.getSelection().focusOffset;
      });

      // prevent the paste of content with style
      this.textArea.addEventListener("paste", (evt) => {
        descartesJS.preventDefault(evt);
        document.execCommand("insertHTML", false, evt.clipboardData.getData("text/plain").replace(/\n/g, "<br>"));
      });

      this.textArea.addEventListener("keydown", (evt) => {
        if ((evt.key == "PageDown") || (evt.key == "PageUp")) {
          descartesJS.preventDefault(evt);
        }
      });

      this.cover.addEventListener("pointerdown", () => {
        let pos = this.evaluator.eval(this.kbexp);

        if (this.activeIfValue) {
          this.parent.keyboard.show(
            this,
            this.kblayout, 
            pos[0][0] || 0,
            pos[0][1] || 0,
            this.id, 
            this.textArea, 
            true
          );
        }
      });
    }
  }

  descartesJS.TextArea = TextArea;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  const PI2 = Math.PI*2;
  const radioTouch = 48;
  const radioTouchImage = 32;

  let evaluator;
  let parser;
  let x;
  let y;
  let width;
  let height;
  let c_pos;
  let ctx;
  let backCtx;
  let constraintPosition;
  let hasTouchSupport;
  let tmp;

  class GraphicControl extends descartesJS.Control {
    /**
     * Descartes graphic control
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the graphic control
     */
    constructor(parent, values) {
      super(parent, values);

      parser = parent.evaluator.parser;

      this.spaceID = values.spaceID || "";
      this.size = values.size || parser.parse("4");
      this.font = values.font || "Serif,PLAIN,12";
      this.image = new Image();
      this.image.onload = function() {
        this.ready = 1;
      }
      this.imageSrc = values.imageSrc || "";
      
      if ((/^\[.*\]$/).test(this.imageSrc)) {
        this.imageSrc = this.parser.parse(this.imageSrc.slice(1, -1));
      }
      else {
        this.imageSrc = this.parser.parse(`'${this.imageSrc}'`);
      }

      // get the Descartes font
      this.font = descartesJS.convertFont(this.font);

      // build the constraint
      if (this.constraintExpr) {
        this.constraint = parser.parse(this.constraintExpr);

        if (this.constraint.type == "(expr)") {
          this.constraint = parser.parse(this.constraintExpr.slice(1, -1));
        }

        if (this.constraint.type == "compOperator") {
          let left  = this.constraint.childs[0];
          let right = this.constraint.childs[1];

          if ( (left.type == "identifier") && (left.value == "y") && (!right.contains("y")) ) {
            this.constVar   = "x";
            this.noConstVar = "y";
            this.evalConst  = this.evalConstXoY;
            this.constraint = right;
          }
          else if ( (left.type == "identifier") && (left.value == "x") && (!right.contains("x")) ) {
            this.constVar   = "y";
            this.noConstVar = "x";
            this.evalConst  = this.evalConstXoY;
            this.constraint = right;
          }
          else {
            this.newt = new descartesJS.R2Newton(this.evaluator, this.constraint);
          }
        }
        else {
          this.constraint = null;
        }

        constraintPosition = new descartesJS.R2(0, 0);
      }

      // get the container
      this.container = this.getContainer();

      // dom element for catch the mouse events
      this.mouseCatcher = descartesJS.newHTML("div", {
        class    : "DescartesGraphicControl",
        id       : this.id,
        dragged  : true,
        tabindex : "-1",
        style    : `z-index:${this.zIndex};touch-action:none;`,
      });

      this.ctx = this.space.ctx;

      this.container.appendChild(this.mouseCatcher);

      // register the mouse and touch events
      this.addEvents();

      this.xStr = this.id + ".x";
      this.yStr = this.id + ".y";
      this.activoStr = this.id + ".activo";
      this.activeStr = this.id + ".active";

      let init_str = ((this.space.id !== "") && (parent.version !== 2)) ? this.space.id + "." : "";
      this.mX = init_str + "mouse_x";
      this.mY = init_str + "mouse_y";
      this.mClicked = init_str + "mouse_clicked";
      this.mClicIzq = init_str + "clic_izquierdo";

      this.init();
    }

    /**
     * Init the graphic control
     */
    init(preservePos) {
      evaluator = this.evaluator;
      hasTouchSupport = descartesJS.hasTouchSupport;

      // find the x and y position
      if (!preservePos) {
        let expr = evaluator.eval(this.expresion)[0];
        this.x = expr[0];
        this.y = expr[1];
        evaluator.setVariable(this.xStr, this.x);
        evaluator.setVariable(this.yStr, this.y);
      }
      this.img_src_eval = (""+evaluator.eval(this.imageSrc)).trim();

      // if the control has an image name
      if ((this.img_src_eval != "") && !((/vacio.gif$/i).test(this.img_src_eval))) {
        this.image = this.parent.getImage(this.img_src_eval);

        this.width  = this.image.width;
        this.height = this.image.height;

        this._w = Math.max(this.width, radioTouchImage);
        this._h = Math.max(this.height, radioTouchImage);
      }
      else {
        this.width  = (evaluator.eval(this.size)*2);
        this.height = (evaluator.eval(this.size)*2);

        this._w = ((hasTouchSupport) && (this.width < radioTouch))  ? radioTouch : this.width;
        this._h = ((hasTouchSupport) && (this.height < radioTouch)) ? radioTouch : this.height;

        // set a style to make the button round
        this.mouseCatcher.style.borderRadius = parseInt( Math.min(this._w, this._h)/2 ) + "px";
      }

      this.mouseCatcher.style.width  = this._w + "px";
      this.mouseCatcher.style.height = this._h + "px";
      this.mouseCatcher.style.left = parseInt(this.space.getAbsoluteX(this.x)-this._w/2)+"px";
      this.mouseCatcher.style.top  = parseInt(this.space.getAbsoluteY(this.y)-this._h/2)+"px";

      evaluator.setVariable(this.activoStr, 0);
      evaluator.setVariable(this.activeStr, 0);

      this.setImage = false;

      this.update();
    }

    /**
     * Update the graphic control
     */
    update() {
      evaluator = this.evaluator;

      if ((""+evaluator.eval(this.imageSrc)).trim() !== this.img_src_eval) {
        this.init(true);
      }

      // check if the control is active and visible
      this.activeIfValue = (evaluator.eval(this.activeif) > 0);
      this.drawIfValue   = (evaluator.eval(this.drawif) > 0);

      // update the position
      this.x = evaluator.getVariable(this.xStr);
      this.y = evaluator.getVariable(this.yStr);

      this.mouseCatcher.style.display = (!this.activeIfValue) ? "none" : "block";
      this.mouseCatcher.style.left = parseInt(this.space.getAbsoluteX(this.x) - this._w/2)+"px";
      this.mouseCatcher.style.top  = parseInt(this.space.getAbsoluteY(this.y) - this._h/2)+"px";

      // eval the constraint
      if (this.constraint) {
        this.evalConst();
      }

      this.draw();
    }

    /**
     * Draw the graphic control
     */
    draw() {
      evaluator = this.evaluator;

      if (this.drawIfValue) {
        ctx = this.ctx;
        backCtx = this.space.backgroundCtx;
        x = parseInt(this.space.getAbsoluteX(this.x)) + 0.5;
        y = parseInt(this.space.getAbsoluteY(this.y)) + 0.5;

        // if the control do not have a image or is not ready
        if (!this.image.ready) {
          width = parseInt(this.width/2);

          ctx.beginPath();
          ctx.arc(x, y, width, 0, PI2);

          ctx.fillStyle = this.colorInt.getColor();
          ctx.fill();

          ctx.lineWidth = 1;
          ctx.strokeStyle = this.color.getColor();
          ctx.stroke();

          if (this.active) {
            ctx.strokeStyle = this.colorInt.borderColor();
            ctx.beginPath();
            ctx.arc(x, y, width-2, 0, PI2);
            ctx.stroke();
          }

          // if has trace
          if (this.trace) {
            backCtx.strokeStyle = this.trace.getColor();
            backCtx.beginPath();
            backCtx.arc(x, y, width, 0, PI2);
            backCtx.stroke();
          }
        }
        // if the control has an image and is ready
        else {
          width  = this.image.width/2;
          height = this.image.height/2;
          if ((this.image.complete) && (!this.setImage)) {
            ctx.drawImage(this.image, parseInt(x-width), parseInt(y-height));
          }

          // if has trace
          if (this.trace) {
            backCtx.save();
            backCtx.translate(x, y);
            backCtx.scale(parseInt(width), parseInt(height));

            backCtx.beginPath();
            backCtx.arc(0, 0, 1, 0, PI2);
            backCtx.restore();

            backCtx.lineWidth = 1;
            backCtx.strokeStyle = this.trace.getColor();
            backCtx.stroke();
          }
        }
      }
    }

    /**
     * Eval the constraint and change the position
     */
    evalConst() {
      constraintPosition.set(this.x, this.y);
      c_pos = this.newt.findZero(constraintPosition, 1/this.space.scale, true);
      this.x = c_pos.x;
      this.y = c_pos.y;
      this.evaluator.setVariable(this.xStr, this.x);
      this.evaluator.setVariable(this.yStr, this.y);
    }

    /**
     * Eval the constraint and change the position
     */
    evalConstXoY() {
      evaluator = this.evaluator;

      tmp = evaluator.getVariable(this.constVar);

      evaluator.setVariable(this.constVar, this[this.constVar]);
      this[this.noConstVar] = evaluator.eval( this.constraint );

      evaluator.setVariable(this.xStr, this.x);
      evaluator.setVariable(this.yStr, this.y);

      evaluator.setVariable(this.constVar, tmp);
    }

    /**
     * Add the control to a space and get the space container
     * @return {HTMLDiv} return the space container
     */
    getContainer() {
      let spaces = this.parent.spaces;

      // if the control is in a internal space
      for (let space_i of spaces) {
        if (space_i.id == this.spaceID) {
          space_i.addCtr(this);
          this.zIndex = space_i.zIndex;
          // set the space to draw the control
          this.space = space_i;
          return space_i.graphicControlContainer;
        }
      }

      // if do not find the space return the first space
      spaces[0].addCtr(this);
      this.zIndex = spaces[0].zIndex;
      // set the space to draw the control
      this.space = spaces[0];
      return spaces[0].graphicControlContainer;
    }

    /**
     * Deactivate the graphic control removing the circle mark
     */
    deactivate() {
      this.active = false;
      this.evaluator.setVariable(this.activoStr, 0);
      this.evaluator.setVariable(this.activeStr, 0);
      this.evaluator.setVariable(this.mClicIzq,  0);
    }

    /**
     * Register the mouse and touch events
     */
    addEvents() {
      let lastTime = 0;
      let posNew;
      const self = this;

      self.click = self.over = self.active = false;

      self.mouseCatcher.addEventListener("pointerdown", onPointerDown);
      self.mouseCatcher.addEventListener("pointerover", onPointerOver);
      self.mouseCatcher.addEventListener("pointerout",  onPointerOut);

      /**
       *
       * @param {Event} evt
       * @private
       */
      function onPointerDown(evt) {
        // remove the focus of the controls
        document.body.focus();
        descartesJS.preventDefault(evt);

        self.whichBtn = descartesJS.whichBtn(evt);

        if ( (self.whichBtn == "L") && (self.activeIfValue) ) {
          self.parent.deactivateControls();
          self.click = self.active = true;

          self.mouseCatcher.setPointerCapture(evt.pointerId);

          self.evaluator.setVariable(self.activoStr, 1);
          self.evaluator.setVariable(self.activeStr, 1);
          self.evaluator.setVariable(self.mClicked, 0);
          self.evaluator.setVariable(self.mClicIzq, 0);

          self.posAnte = descartesJS.getCursorPosition(evt, self.container);
          self.prePos = { 
            x: self.space.getAbsoluteX(self.x), 
            y: self.space.getAbsoluteY(self.y) 
          };

          self.evaluator.setVariable(self.mX, self.space.getRelativeX(self.posAnte.x));
          self.evaluator.setVariable(self.mY, self.space.getRelativeY(self.posAnte.y));

          self.parent.update();

          self.mouseCatcher.addEventListener("pointermove", onPointerMove);
          self.mouseCatcher.addEventListener("pointerup", onPointerUp);
          self.mouseCatcher.addEventListener("pointercancel", onPointerUp);
        }
      }

      /**
       *
       * @param {Event} evt
       * @private
       */
      function onPointerUp(evt) {
        descartesJS.preventDefault(evt);

        self.mouseCatcher.releasePointerCapture(evt.pointerId);

        if (evt.type == "pointerup") {
          self.evaluator.setVariable(self.mClicked, 1);
          self.evaluator.setVariable(self.mClicIzq, 1);
        }

        if ((self.activeIfValue) || (self.active)) {
          self.click = false;

          // remove all event listener
          self.mouseCatcher.removeEventListener("pointermove", onPointerMove);
          self.mouseCatcher.removeEventListener("pointerup", onPointerUp);
          self.mouseCatcher.removeEventListener("pointercancel", onPointerUp);

          posNew = (descartesJS.getCursorPosition(evt, self.container)) || self.posAnte;

          self.posX = self.prePos.x - (self.posAnte.x - posNew.x);
          self.posY = self.prePos.y - (self.posAnte.y - posNew.y);

          self.evaluator.setVariable(self.xStr, self.space.getRelativeX(self.posX));
          self.evaluator.setVariable(self.yStr, self.space.getRelativeY(self.posY));
          self.evaluator.setVariable(self.mX, self.space.getRelativeX(posNew.x));
          self.evaluator.setVariable(self.mY, self.space.getRelativeY(posNew.y));

          self.parent.updateControls();
          self.parent.update();

          self.mouseCatcher.style.left = (self.space.getAbsoluteX(self.x)-self._w/2)+"px";
          self.mouseCatcher.style.top  = (self.space.getAbsoluteY(self.y)-self._h/2)+"px";
        }

        let act = self.evaluator.getVariable(self.activeStr);

        // deactivate control
        self.parent.deactivateControls();
        self.parent.updateControls();
        self.evaluator.setVariable(self.activoStr, act);
        self.evaluator.setVariable(self.activeStr, act);
        self.parent.update();
      }

      /**
       *
       * @param {Event}
       * @private
       */
      function onPointerMove(evt) {
        descartesJS.preventDefault(evt);

        self.evaluator.setVariable(self.mClicked, 0);
        self.evaluator.setVariable(self.mClicIzq, 0);

        posNew = descartesJS.getCursorPosition(evt, self.container);

        self.posX = self.prePos.x - (self.posAnte.x - posNew.x);
        self.posY = self.prePos.y - (self.posAnte.y - posNew.y);

        self.evaluator.setVariable(self.xStr, self.space.getRelativeX(self.posX));
        self.evaluator.setVariable(self.yStr, self.space.getRelativeY(self.posY));
        self.evaluator.setVariable(self.mX, self.space.getRelativeX(posNew.x));
        self.evaluator.setVariable(self.mY, self.space.getRelativeY(posNew.y));

        // limit the number of updates in the lesson
        if (Date.now() - lastTime > 80) {
          // update the controls
          self.parent.updateControls();
          self.parent.update();
          lastTime = Date.now();
        }
      }

      /**
       *
       * @param {Event} evt
       * @private
       */
      function onPointerOver(evt) {
        self.over = true;
      }

      /**
       *
       * @param {Event} evt
       * @private
       */
      function onPointerOut(evt) {
        self.over = false;
      }
    }
  }

  descartesJS.GraphicControl = GraphicControl;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS, babel) => {
  const regExpImage = /[\w-//]*(\.png|\.jpg|\.gif|\.svg|\.webp)/i;
  const interval_steps_regex = /interval|steps/;
  const NAME_STATE = 0;
  const VALUE_WORD_STATE = 1;
  const VALUE_STRING_STATE = 2;

  let temp;
  let babel_param_name;
  let spaceObj;
  let controlObj;
  let graphicObj;
  let auxiliarObj;

  class LessonParser {
    /**
     * Parser of principal elements of descartes
     * @param {DescartesApp} parent the Descartes application
     */
    constructor(parent) {
      this.parent = parent;
      this.parser = parent.evaluator.parser;
    }

    /**
     * Parse the button configuration
     * @param {String} values is the string containing the values ​​that define the button configuration
     * @return {Object} return a configuration object with the corresponding values
     */
    parseButtonsConfig(values) {
      // default values
      let buttonConfigObj = { rowsNorth: 0, rowsSouth: 0, widthEast: 125, widthWest: 125, height: 23 };

      // remove the single quotation marks of the string of values, and divides the values in parameter name and value
      // traverse all values and assign to variables of the button configuration
      for (let [param_name, param_value] of this.split(values)) {
        babel_param_name = babel[param_name];

        switch(babel_param_name) {
          //
          case("rowsNorth"):
          case("rowsSouth"):
          case("widthEast"):
          case("widthWest"):
          case("height"):
            buttonConfigObj[babel_param_name] = parseInt(param_value);
          break;

          //
          case("about"):
          case("config"):
          case("init"):
          case("clear"):
            buttonConfigObj[babel_param_name] = (babel[param_value] == "true");
          break;

          // any variable missing
          default:
            console.warn(`Propiedad de botones no identificada: <${param_name}> valor: <${param_value}>`);
          break;
        }
      }

      return buttonConfigObj;
    }

    /**
     * Parse and create a space
     * @param {String} values is the string containing the values ​​that define the space
     * @return {Space} return a space constructed with the corresponding values
     */
    parseSpace(values) {
      // object containing all the values ​​found in values
      spaceObj = {};

      // remove the single quotation marks of the string of values, and divides the values in parameter name and value
      // traverse all values and assign to variables to the space
      for (let [param_name, param_value] of this.split(values)) {
        babel_param_name = babel[param_name];

        //////////////////////////////////////////
        descartesJS.DEBUG.pName = param_name;
        descartesJS.DEBUG.objectName = "Space";
        //////////////////////////////////////////

        switch(babel_param_name) {
          // information
          case("info"):
          break;

          // the type of the space (2D, 3D or another)
          case("type"):
            if ((param_value == "R2") || (param_value == "R3")) {
              param_value = babel[param_value];
            }
            spaceObj[babel_param_name] = param_value;
          break;

          // identifier
          case("id"):
            // get the id for the debug
            descartesJS.DEBUG.idName = param_value;
          // text of the X axis
          case("x_axis"):
          // text of the Y axis
          case("y_axis"):
          // control identifier (for arquimedes position)
          case("cID"):
          // file name of an external space
          case("file"):
          // width of the space border
          case("border_width"):
          // border radius of the space
          case("border_radius"):
            spaceObj[babel_param_name] = param_value;
          break;

          // fixed condition
          case("fixed"):
          // condition to show the numbers in the space
          case("numbers"):
          // sensitive to mouse movements condition
          case("sensitive_to_mouse_movements"):
          // space 3D
          case("3D"):
          // split option for the render
          case("split"):
          // resizable
          case("resizable"):
            spaceObj[babel_param_name] = (babel[param_value] == "true");
          break;

          // how the background image is positioned
          case("bg_display"):
          // render mode sort, painter, raytrace
          case("render"):
            spaceObj[babel_param_name] = babel[param_value];
          break;

          // color of the border
          case("border_color"):
          // color of the net
          case("net"):
          // color of the net 10
          case("net10"):
          // color of the axis
          case("axes"):
          // color of the coordinate text of the mouse
          case("text"):
            spaceObj[babel_param_name] = "";
            if (param_value != "") {
              spaceObj[babel_param_name] = (babel[param_value] == "false") ? "" : new descartesJS.Color(param_value, this.parent.evaluator);
            }
          break;

          // x position of origin
          case("O.x"):
            spaceObj["OxExpr"] = param_value;
          break;

          // y position of origin
          case("O.y"):
            spaceObj["OyExpr"] = param_value;
          break;

          // background image
          case("image"):
            spaceObj["imageSrc"] = param_value;
          break;

          // x position
          case("x"):
          // y position
          case("y"): 
            temp = param_value.trim();

            let dimension = (babel_param_name == "x") ? this.parent.container.width : this.parent.container.height;
       
            // if specified with a percentage use the parent container's dimension to get the value in pixels
            if (temp.endsWith("%")) {  
              spaceObj[babel_param_name + "PercentExpr"] = temp;
              temp = ""+(dimension * parseFloat(temp) / 100);
            }
       
            spaceObj[babel_param_name + "Expr"] = this.parser.parse(temp);
          break;

          // width
          case("width"):
          //height
          case("height"): 
            temp = param_value.trim();
            spaceObj[babel_param_name[0] + "ModExpr"] = temp;

            // if specified with a percentage use the parent container's dimension to get the value in pixels
            if (temp.endsWith("%")) {  
              spaceObj[babel_param_name[0] + "Expr"] = temp;
              temp = this.parent.container[babel_param_name] * parseFloat(temp) / 100;
            }
            // if not specified with a percentage get the numerical value of the position
            else {
              temp = parseFloat(param_value);

              // whether to convert the value to a number the values ​​are different, then the width becomes the width of the parent container
              if (temp != param_value) {
                temp = this.parent.container[babel_param_name]; // default value
                spaceObj[`_${babel_param_name[0]}_`] = param_value.trim();
              }
            }
       
            spaceObj[babel_param_name[0]] = temp;
          break;

          // drawif condition
          case("drawif"):
            if (param_value != "") {
              spaceObj[babel_param_name] = this.parser.parse(param_value);
            }
          break;

          // scale
          case("scale"):
            temp = parseFloat(param_value);

            // whether to convert the value to a number the values ​​are different, then use the default value
            // this case occurs when the scale has an invalid value
            if (isNaN(temp)) {
              temp =  48; // default value
            }

            spaceObj[babel_param_name] = temp;
          break;

          // background color
          case("background"):
            spaceObj[babel_param_name] = new descartesJS.Color(param_value, this.parent.evaluator);
          break;

          // any variable missing
          default:
            console.warn(`Propiedad del espacio no identificada: <${param_name}> valor: <${param_value}>`);
          break;
        }
      }

      return new descartesJS["Space" + spaceObj.type](this.parent, spaceObj);
    }

    /**
     * Parse and create a control
     * @param {String} values is the string containing the values ​​that define the control
     * @return {Control} return a control constructed with the corresponding values
     */
    parseControl(values) {
      // object containing all the values ​​found in values
      controlObj = { type: "Numeric", gui: "Spinner" };

      // remove the single quotation marks of the string of values, and divides the values in parameter name and value
      // traverse all values and assign to variables to the control
      for (let [param_name, param_value] of this.split(values)) {
        babel_param_name = babel[param_name];

        //////////////////////////////////////////
        descartesJS.DEBUG.pName = param_name;
        descartesJS.DEBUG.objectName = "Control";
        //////////////////////////////////////////

        switch(babel_param_name) {
          // information
          case("info"):
          break;

          // type of the control
          case("type"):
            temp = babel[param_value.trim()];
            if (temp == "graphic") {
              temp = "GraphicControl";
            }
            else if (temp == "text") {
              temp = "TextArea";
            }
            controlObj[babel_param_name] = firstLetterUppercase(temp);
          break;

          // interface (spinner, button, etc)
          case("gui"):
            temp = babel[param_value];
            if (temp == "textfield") {
              temp = "TextField";
            }
            controlObj[babel_param_name] = firstLetterUppercase(temp);
          break;

          // identifier
          case("id"):
            // get the id for the debug
            descartesJS.DEBUG.idName = param_value;
          // name
          case("name"):
          // parameter of the action
          case("parameter"):
          // tooltip
          case("tooltip"):
          // font tooltip
          case("tooltipFont"):
          // explanation
          case("Explanation"):
          // font explanation
          case("ExplanationFont"):
          // control identifier (for rtf position)
          case("cID"):
          // control menu options
          case("options"):
          // control graphic text font
          case("font"):
          // control graphic text font
          case("font_family"):
          // file name of a video or audio control
          case("file"):
          // answer pattern
          case("answer"):
          // css class
          case("cssClass"):
          // css class
          case("radio_group"):
          // extra style for the buttons
          case("extra_style"):
          // kblayout
          case("kblayout"):
            controlObj[babel_param_name] = param_value;
          break;

          // region
          case("region"):
          // position
          case("position"):
          // action
          case("action"):
          // relative position of control messages
          case("msg_pos"):
          // video control poster image
          case("poster"):
          // text alignment
          case("text_align"):
          // image alignment
          case("image_align"):
          // condition to make the spinner horizontal
          case("btn_pos"):
            controlObj[babel_param_name] = babel[param_value];
          break;

          // condition to use fixed notation in the text
          case("fixed"):
          // visible condition
          case("visible"):
          // condition for the discrete increment
          case("discrete"):
          // condition for a only text control
          case("onlyText"):
          // condition to evaluate the control
          case("evaluate"):
          // condition to auto play a video or audio control
          case("autoplay"):
          // condition to loop a video or audio control
          case("loop"):
          // condition to show the controls of a video or audio control
          case("controls"):
          // condition to show or remove the gradient in the buttons
          case("flat"):
          // condition to show or not a virtual keyboard
          case("keyboard"):
            controlObj[babel_param_name] = (babel[param_value] == "true");
          break;

          // color text
          case("color"):
          // color-int text
          case("colorInt"):
          // background color of control label
          case("label_color"):
          // text color of control label
          case("label_text_color"):
          // control graphic trace
          case("trace"):
            controlObj[babel_param_name] = new descartesJS.Color(param_value, this.parent.evaluator);
          break;

          // font size
          case("font_size"):
          // drawif condition
          case("drawif"):
          // activeif condition
          case("activeif"):
          // number of decimals of the text in the graphic control
          case("decimals"):
          // minimum value
          case("min"):
          // maximum value
          case("max"):
          // control graphic size
          case("size"):
            if (param_value !== "") {
              controlObj[babel_param_name] = this.parser.parse(param_value);
            }
          break;

          // control graphic constraint
          case("constraint"):
            controlObj["constraintExpr"] = param_value;
          break;

          // image
          case("image"):
            controlObj["imageSrc"] = param_value;
          break;

          // image for the decrement button in spinners
          case("image_dec"):
            controlObj["image_dec_src"] = param_value;
          break;

          // image for the incremente button in spinners
          case("image_inc"):
            controlObj["image_inc_src"] = param_value;
          break;

          // id of the containing space
          case("space"):
            controlObj["spaceID"] = param_value;
          break;
            
          // expression of the position and size
          case("expresion"):
          // expression of the position of the keyboard
          case("kbexp"):
            controlObj[babel_param_name] = this.parser.parse(param_value.replace(")(", ","));
          break;

          // border color of the text
          case("borderColor"):
            controlObj[babel_param_name] = (babel[param_value] == "false") ? "" : param_value;
          break;

          // bold text condition
          case("bold"):
          // italic text condition
          case("italics"):
            if (babel[param_value] != "false") {
              controlObj[babel_param_name] = babel_param_name;
            }
          break;

          // underline text condition
          case("underlined"):
            if (babel[param_value] != "false") {
              controlObj[babel_param_name] = true;
            }
          break;

          // value
          case("value"):
            // replace the pipes with single quotation marks in the text value
            let tmpVal = param_value.replace(/&squot;/g, "'").replace(/^\|(.*)\|$/, "'$1'");

            // the value expression for future evaluation
            controlObj["valueExpr"] = this.parser.parse(tmpVal);

            // the value string for reference
            controlObj["valueExprString"] = tmpVal;
          break;

          // increment
          case("incr"):
            if (param_value != 0) {
              controlObj[babel_param_name] = this.parser.parse(param_value);
            }
          break;

          // condition to show the text content in exponential notation
          case("exponentialif"):
            // parse the possible expression
            controlObj[babel_param_name] = parseFloat(param_value);
          break;

          // control text area
          case("text"):
            controlObj[babel_param_name] = param_value;
          break;

          // any variable missing
          default:
            let ind    = param_name.indexOf(".");
            let prefix = babel[param_name.slice(0,ind)];
            let sufix  = babel[param_name.slice(ind+1)];

            // find the font used in the parameter or the explanation or the tooltip
            if ((sufix == "font") && (/parameter|Explanation|tooltip/).test(prefix)) {
              controlObj[prefix+"Font"] = param_value;
              break;
            }

            console.warn(`Propiedad de control no identificada: <${param_name}> valor: <${param_value}>`);
          break;
        }
      }

      return new descartesJS[(controlObj.type == "Numeric") ? controlObj.gui : controlObj.type](this.parent, controlObj);
    }

    /**
     * Parse and create a graphic
     * @param {String} values is the string containing the values ​​that define the graphic
     * @param {Boolean} abs_coord is a boolean specifying the use of absolute coordinate in macro graphics
     * @param {Boolean} background is a boolean specifying that draw in the background the macro graphics
     * @param {Node} rotateExp is a expression that specify a rotation for the macro graphics
     * @return {Graphic} return a graphic constructed with the corresponding values
     */
    parseGraphic(values, abs_coord, background, rotateExp) {
      // object containing all the values ​​found in values
      graphicObj = { rotateExp: rotateExp, parameter: "t" };

      // remove the single quotation marks of the string of values, and divides the values in parameter name and value
      // traverse all values and assign to variables del graphic
      for (let [param_name, param_value] of this.split(values)) {
        babel_param_name = babel[param_name];

        //////////////////////////////////////////
        descartesJS.DEBUG.pName = param_name;
        descartesJS.DEBUG.objectName = "Graphic";
        //////////////////////////////////////////

        if (param_value != "") {
          switch(babel_param_name) {
            // information
            case("info"):
            break;

            // type
            case("type"):
              // get the type for the debug
              descartesJS.DEBUG.idName = param_value;
              graphicObj[babel_param_name] = firstLetterUppercase( babel[param_value] );
            break;

            // text alignment
            case("align"):
            // anchor text
            case("anchor"):
            // line dash
            case("lineDash"):
              graphicObj[babel_param_name] = babel[param_value];
            break;

            // condition to draw the graphic in the background
            case("background"):
            // type of coordinates
            case("abs_coord"):
            // visible condition
            case("visible"):
            // editable condition
            case("editable"):
            // condition to use fixed notation in the text
            case("fixed"):
            // arc condition to use vectors
            case("vectors"):
            // bold text condition
            case("bold"):
            // italic text condition
            case("italics"):
            // underline text condition
            case("underlined"):
              graphicObj[babel_param_name] = (babel[param_value] == "true");
            break;

            // shadow color
            case("shadowColor"):
            // color
            case("color"):
            // fill color
            case("fill"):
            // equation fill+ color
            case("fillP"):
            // equation fill- color
            case("fillM"):
            // arrow color
            case("arrow"):
            // trace
            case("trace"):
              // patch for catala
              graphicObj[babel_param_name] = (babel[param_value] == "false") ? "" : new descartesJS.Color(param_value, this.parent.evaluator);
            break;

            // border text size parameter
            case("border_size"):
            // shadow blur parameter
            case("shadowBlur"):
            // shadow offset x parameter
            case("shadowOffsetX"):
            // shadow offset y parameter
            case("shadowOffsetY"):
            // family parameter
            case("family"):
            // parameter of a curve
            case("parameter"):
            // text font
            case("font"):
            // text font_family
            case("font_family"):
            // macro name
            case("name"):
            // arc init angle
            case("init"):
            // arc end angle
            case("end"):
              graphicObj[babel_param_name] = param_value;
            break;

            // drawif condition
            case("drawif"):
            // width
            case("width"):
            // number of decimals of the text in the graphic
            case("decimals"):
            // size
            case("size"):
            // arrow spear size
            case("spear"):
            // arc center
            case("center"):
            // arc radius
            case("radius"):
            // border radius
            case("border_radius"):
            // image opacity
            case("opacity"):
            // image and macro rotation
            case("inirot"):
            // macro initial position
            case("inipos"):
            // range
            case("range"):
            // clip region
            case("clip"):
              if (param_value !== "") {
                graphicObj[babel_param_name] = this.parser.parse(param_value);
              }
            break;

            // font size 
            case("font_size"):
              // check for values of the form [x]
              param_value = param_value.trim();

              if (param_value.startsWith("[") && param_value.endsWith("]")) {
                param_value = param_value.slice(1, -1);
              }

              if (param_value !== "") {
                graphicObj[babel_param_name] = this.parser.parse(param_value);
              }
            break;

            // space identifier
            case("space"):
              graphicObj[babel_param_name+"ID"] = param_value;
            break;

            // expression
            case("expresion"):
              if (param_value !== "") {
                if (graphicObj.type != "Macro") {
                  graphicObj[babel_param_name] = this.parser.parse(param_value);
                  graphicObj[babel_param_name+"String"] = param_value;
                }
                else {
                  graphicObj[babel_param_name] = param_value;
                }
              }
            break;

            // text
            case("text"):
              graphicObj[babel_param_name] = param_value;
            break;

            // file name
            case("file"):
              let fileTmp = param_value.replace(/&squot;/g, "'").trim();

              // filename in expression
              if (fileTmp.startsWith("[") && fileTmp.endsWith("]")) {
                fileTmp = fileTmp.slice(1, -1);
              }

              // explicit image file name
              if (regExpImage.test(fileTmp)) {
                fileTmp = `'${fileTmp}'`;
              }

              // reference image
              if (!fileTmp.startsWith("data:image/")) {
                graphicObj[babel_param_name] = this.parser.parse(fileTmp);
              }
              // add single quotes to the data url text
              else {
                graphicObj[babel_param_name] = this.parser.parse(`'${fileTmp}'`);
              }
            break;

            // color border
            case("border"):
              if ( (param_value != "") && (babel[param_value] != "false") ) {
                graphicObj[babel_param_name] = new descartesJS.Color(param_value, this.parent.evaluator);
              }
            break;

            // any variable missing
            default:
              // family parameters
              if (graphicObj["family"] != undefined) {
                let family_length = graphicObj["family"].length+1;

                if (param_name.slice(0, family_length) == (graphicObj["family"]+".")) {
                  let tmp_param_name = babel[param_name.slice(family_length)];
                  if (interval_steps_regex.test(tmp_param_name) && (param_value != "")) {
                    graphicObj["family_"+tmp_param_name] = this.parser.parse(param_value);
                  }

                  break;
                }
              }

              // curve and macro parameter
              if (graphicObj["parameter"] != undefined) {
                if (param_name.match(graphicObj["parameter"] + ".")) {

                  // default parameter in a macro
                  let tmp_macro_param = param_name.slice(0, param_name.indexOf(graphicObj["parameter"]) + graphicObj["parameter"].length);
                  if (graphicObj["parameter"] !== tmp_macro_param) {
                    graphicObj["parameter"] = tmp_macro_param;
                  }

                  let tmp_param_name = babel[param_name.slice(graphicObj["parameter"].length +1)];
                  if (interval_steps_regex.test(tmp_param_name) && (param_value != "")) {
                    graphicObj["parameter_"+tmp_param_name] = this.parser.parse(param_value);
                  }

                  break;
                }
              }

              console.warn(`Propiedad del gráfico no identificada: <${param_name}> valor: <${param_value}>`);
            break;
          }
        } // end switch

      } // end if

      // MACRO //
      // when absolute coordinates are used
      if (abs_coord) {
        graphicObj.abs_coord = abs_coord;
      }
      // if have to draw the macro in the background
      if (background) {
        graphicObj.background = background;
      }
      // MACRO //

      return new descartesJS[graphicObj.type](this.parent, graphicObj);
    }

    /**
     * Parse and create a 3D graphic
     * @param {String} values is the string containing the values ​​that define the 3D graphic
     * @param {Boolean} abs_coord is a boolean specifying the use of absolute coordinate in macro graphics
     * @param {Boolean} background is a boolean specifying that draw in the background the macro graphics
     * @param {Node} rotateExp is a expression that specify a rotation for the macro graphics
     * @return {3DGraphic} return a 3D graphic constructed with the corresponding values
     */
    parse3DGraphic(values, abs_coord, background, rotateExp) {
      // object containing all the values ​​found in values
      graphicObj = { 
        rotateExp: rotateExp,
        parameter: "t"
      };

      // remove the single quotation marks of the string of values, and divides the values in parameter name and value
      // traverse all values and assign to variables del graphic
      for (let [param_name, param_value] of this.split(values)) {
        babel_param_name = babel[param_name];

        //////////////////////////////////////////
        descartesJS.DEBUG.pName = param_name;
        descartesJS.DEBUG.objectName = "Graphic3D";
        //////////////////////////////////////////

        switch(babel_param_name) {
          // information
          case("info"):
          break;

          // type
          case("type"):
            // get the type for the debug
            descartesJS.DEBUG.idName = param_value;

            graphicObj[babel_param_name] = firstLetterUppercase( babel[param_value] );
          break;

          // illumination model
          case("model"):
          // text alignment
          case("align"):
          // anchor text
          case("anchor"):
          // line dash
          case("lineDash"):
            graphicObj[babel_param_name] = babel[param_value];
          break;

          // shadow color
          case("shadowColor"):
          // fill color of the curve
          case("fill"):
            // patch for catala
            graphicObj[babel_param_name] = (babel[param_value] == "false") ? "" : new descartesJS.Color(param_value, this.parent.evaluator);
          break;

          // condition to draw the graphic in the background
          case("background"):
          // condition to use fixed notation in the text
          case("fixed"):
          // condition to calculate the intersection edges of faces
          case("split"):
          // bold text condition
          case("bold"):
          // italic text condition
          case("italics"):
          // underline text condition
          case("underlined"):
            graphicObj[babel_param_name] = (babel[param_value] == "true");
          break;

          // condition to draw the edges
          case("edges"):
            // patch for catala
            if (babel[param_value] == "false") {
              graphicObj[babel_param_name] = "";
            }
            else {
              if (babel[param_value] == "true") {
                param_value = "808080";
              }
              graphicObj[babel_param_name] = new descartesJS.Color(param_value, this.parent.evaluator);
            }
          break;

          // color border
          case("border"):
            if ( (param_value != "") && (babel[param_value] != "false") ) {
              graphicObj["border"] = new descartesJS.Color(param_value, this.parent.evaluator);
            }
          break;

          // color
          case("color"):
          // back face color
          case("backcolor"):
            graphicObj[babel_param_name] = new descartesJS.Color(param_value, this.parent.evaluator);
          break;

          // drawif condition
          case("drawif"):
          // width
          case("width"):
          // length
          case("length"):
          // height
          case("height"):
          // R
          case("R"):
          // r
          case("r"):
          // number of decimals of the text in the graphic
          case("decimals"):
          // Nu parameter
          case("Nu"):
          // Nv parameter
          case("Nv"):
          // initial position
          case("inipos"):
          // end position
          case("endpos"):
          // slope angle of the text
          case("offset_angle"):
          // offset from the point to the text
          case("offset_dist"):
          // font size
          case("font_size"):
            if (param_value != "") {
              graphicObj[babel_param_name] = this.parser.parse(param_value);
            }
          break;

          // border text size parameter
          case("border_size"):
          // shadow blur parameter
          case("shadowBlur"):
          // shadow offset x parameter
          case("shadowOffsetX"):
          // shadow offset y parameter
          case("shadowOffsetY"):
          // family parameter
          case("family"):
          // curve parameter
          case("parameter"):
          // font text
          case("font"):
          // text font_family
          case("font_family"):
          // name
          case("name"):
          // initial rotation
          case("inirot"):
          // end rotation
          case("endrot"):
            graphicObj[babel_param_name] = param_value;
          break;

          // space identifier
          case("space"):
            graphicObj[babel_param_name + "ID"] = param_value;
          break;

          // expression
          case("expresion"):
            if (!(/Macro|Curve|Surface/).test(graphicObj.type)) {
              graphicObj[babel_param_name] = this.parser.parse(param_value);
              graphicObj["expresionString"] = param_value;
            }
            else {
              graphicObj[babel_param_name] = param_value.replace(/\\n/g, ";");
            }
          break;

          // text
          case("text"):
            graphicObj["text"] = param_value;
          break;

          // file name
          case("file"):
            let fileTmp = param_value.replace(/&squot;/g, "'").trim();

            // filename in expression
            if (fileTmp.startsWith("[") && fileTmp.endsWith("]")) {
              fileTmp = fileTmp.slice(1, -1);
            }

            if ((/./).test(fileTmp)) {
              fileTmp = `'${fileTmp}'`;
            }

            graphicObj[babel_param_name] = this.parser.parse(fileTmp);
          break;

          //
          default:
            // family parameters
            if (graphicObj["family"] != undefined) {
              let family_length = graphicObj["family"].length+1;

              if (param_name.slice(0, family_length) == (graphicObj["family"]+".")) {
                let tmp_param_name = babel[param_name.slice(family_length)];
                if (interval_steps_regex.test(tmp_param_name) && (param_value != "")) {
                  graphicObj["family_"+tmp_param_name] = this.parser.parse(param_value);
                }

                break;
              }
            }

            console.warn(`Propiedad del gráfico 3D no identificada: <${param_name}> valor: <${param_value}>`);
          break;
        }
      }

      return new descartesJS[graphicObj.type + "3D"](this.parent, graphicObj);
    }

    /**
     * Parse and create an auxiliary
     * @param {String} values is the string containing the values ​​that define the auxiliary
     * @return {Auxiliary} return a auxiliary constructed with the corresponding values
     */
    parseAuxiliar(values) {
      // object containing all the values ​​found in values
      auxiliarObj = {};

      // remove the single quotation marks of the string of values, and divides the values in parameter name and value
      values = this.split(values);

      for (let i=0, l=values.length; i<l; i++) {
        values[i][1] = (values[i][1]).replace(/&squot;/g, "'");
      }

      // traverse all values and assign to variables del auxiliar
      for (let [param_name, param_value] of values) {
        babel_param_name = babel[param_name];

        //////////////////////////////////////////
        descartesJS.DEBUG.pName = param_name;
        descartesJS.DEBUG.objectName = "Auxiliar";
        //////////////////////////////////////////

        switch(babel_param_name) {
          // information
          case("info"):
          // code
          case("code"):
          // doc
          case("doc"):
          break;

          // identifier
          case("id"):
            // get the id for the debug
            descartesJS.DEBUG.idName = param_value;
          // file name of a vector
          case("file"):
          // init expression
          case("init"):
          // do expression
          case("doExpr"):
          // while expression
          case("whileExpr"):
          // function range
          case("range"):
          // local variables
          case("local"):
          // expression
          case("expresion"):
          // event condition
          case("condition"):
          // event parameter
          case("parameter"):
            auxiliarObj[babel_param_name] = param_value.replace(/&squot;/g, "'");
          break;

          // editable condition
          case("editable"):
          // constant condition
          case("constant"):
          // vector condition
          case("array"):
          // matrix condition
          case("matrix"):
          // algorithm condition
          case("algorithm"):
          // event expression
          case("event"):
          // sequence condition
          case("sequence"):
            auxiliarObj[babel_param_name] = (babel[param_value] == "true");
          break;

          // number of elements in a vector
          case("size"):
          // number of rows in a matrix
          case("rows"):
          // number of columns in a matrix
          case("columns"):
          // x
          case("x"):
          // y
          case("y"):
          // width
          case("width"):
          // height
          case("height"):
            auxiliarObj[babel_param_name] = this.parser.parse(param_value);
          break;

          // type of evaluation
          case("evaluate"):
          // // event expression
          // case("event"):
          // execution expression of an event
          case("execution"):
          // relative position of event messages
          case("msg_pos"):
          // event action
          case("action"):
          // type
          case("type"):
            auxiliarObj[babel_param_name] = babel[param_value];
          break;
          //////////////////////////////

          // any variable missing
          default:
            let ind    = param_name.indexOf(".");
            let prefix = babel[param_name.slice(0, ind)];
            let sufix  = babel[param_name.slice(ind+1)];

            // find the font of the parameter
            if ((prefix == "parameter") && (sufix == "font")) {
              auxiliarObj[prefix+"Font"] = param_value;
              break;
            }

            console.warn(`Propiedad del auxiliar no identificada: <${param_name}> valor: <${param_value}>`);
          break;
        }
      }

      if (auxiliarObj.sequence) {
        auxiliarObj.type = "sequence";
      }
      else if (auxiliarObj.constant) {
        auxiliarObj.type = "constant";
      }
      else if ((auxiliarObj.algorithm) && (auxiliarObj.evaluate)) {
        auxiliarObj.type = "algorithm";
      }
      else if ((auxiliarObj.array) && (!auxiliarObj.matrix) && (auxiliarObj.id.charAt(auxiliarObj.id.length-1) != ")")) {
        auxiliarObj.type = "vector";
      }
      else if ((auxiliarObj.matrix) && (auxiliarObj.id.charAt(auxiliarObj.id.length-1) != ")")) {
        auxiliarObj.type = "matrix";
      }
      else if ((auxiliarObj.event) && (auxiliarObj.id.charAt(auxiliarObj.id.length-1) != ")")) {
        auxiliarObj.type = "event";
      }
      else if (auxiliarObj.type == "library") {
        auxiliarObj.type = "library";
      }
      else {
        if (auxiliarObj.id.charAt(auxiliarObj.id.length-1) == ")") {
          auxiliarObj.type = "function";
        }
        else {
          auxiliarObj.type = "variable";
        }
      }
      descartesJS.DEBUG.typeName = auxiliarObj.type;

      switch(auxiliarObj.type) {
        case("sequence"):
          new descartesJS.Function(this.parent, auxiliarObj);
        break;

        case("algorithm"):
          this.parent.auxiliaries.push( new descartesJS.Algorithm(this.parent, auxiliarObj) );
        break;

        case("constant"):
        case("vector"):
        case("matrix"):
          // only once evaluation
          let aux;
          if (auxiliarObj.type == "constant") {
            aux = new descartesJS.Constant(this.parent, auxiliarObj);
          }
          else if (auxiliarObj.type == "vector") {
            aux = new descartesJS.Vector(this.parent, auxiliarObj);
          }
          else {
            aux = new descartesJS.Matrix(this.parent, auxiliarObj);
          }

          // always evaluation
          if ((auxiliarObj.evaluate) && (auxiliarObj.evaluate == "always")) {
            this.parent.auxiliaries.push(aux);
          }
        break;

        case("event"):
          this.parent.events.push( new descartesJS.Event(this.parent, auxiliarObj) );
        break;

        case("library"):
          new descartesJS.Library(this.parent, auxiliarObj);
        break;

        case("variable"):
          new descartesJS.Variable(this.parent, auxiliarObj);
        break;

        default:
          new descartesJS.Function(this.parent, auxiliarObj);
        break;
      }
    }

    /**
     * Parse and create an action
     * @param {String} theAction is the string containing the values ​​that define the action
     * @return {Action} return a action constructed with the corresponding values
     */
    parseAction(theAction) {
      // if has some action then create it
      if (theAction.action) {
        return new descartesJS[firstLetterUppercase(theAction.action)](theAction.parent, theAction.parameter);
      }

      // if don't have some action then return a function that does nothing
      return { execute : () => {} };
    }

    /**
     * Parse and create an animation
     * @param {String} values is the string containing the values ​​that define the animation
     * @return {Animation} return a animation constructed with the corresponding values
     */
    parseAnimation(values) {
      // object containing all the values ​​found in values
      let animationObj = {};

      // remove the single quotation marks of the string of values, and divides the values in parameter name and value
      // traverse all values and assign to variables of the animation
      for (let [param_name, param_value] of this.split(values)) {
        babel_param_name = babel[param_name];

        //////////////////////////////////////////
        descartesJS.DEBUG.pName = param_name;
        descartesJS.DEBUG.objectName = "Animation";
        //////////////////////////////////////////

        switch(babel_param_name) {
          // information
          case("info"):
          break;

          // identifier
          case("id"):
          // time delay
          case("delay"):
          // init expression
          case("init"):
          // do expression
          case("doExpr"):
          // while expression
          case("whileExpr"):
            animationObj[babel_param_name] = param_value.replace(/&squot;/g, "'");
          break;

          // condition to show the controls
          case("controls"):
          // condition to star automatically
          case("auto"):
          // condition to loop
          case("loop"):
          // algorithm condition
          case("algorithm"):
          // type of evaluation
          case("evaluate"):
            animationObj[babel_param_name] = (babel[param_value] == "true");
          break;

          // any variable missing
          default:
            console.warn(`Propiedad de la animación no identificada: <${param_name}> valor: <${param_value}>`);
          break;
        }
      }

      return (new descartesJS.Animation(this.parent, animationObj));
    }

    /**
     * Removes single quotes in the value and divided into an array of parameters name and value pairs
     * @param {String} values the string to divided
     * @return {Array<Array<String>>} return the array of name and value pairs
     */
    split(values) {
      if (typeof(values) != "string") {
        return [];
      }

      values = (values || "").trim();

      let state = NAME_STATE;
      let splitValues = [];
      let pos = 0;
      let name_ini = 0;
      let name_end = -1;
      let value_ini = -1;
      let value_end = -1;
      let cond;

      while (pos < values.length) {
        // get the name
        if (state == NAME_STATE) {
          while ((pos < values.length) && (state == NAME_STATE)) {
            if (values[pos] == "=") {
              name_end = pos;

              state = VALUE_WORD_STATE;

              if (values[pos+1] == "'") {
                state = VALUE_STRING_STATE;
                pos++;
              }

              value_ini = pos+1;
            }

            pos++;
          }
        }

        // get the value
        else {
          while ((pos < values.length) && (state != NAME_STATE)) {
            // determine if the value is finish
            cond = (state == VALUE_WORD_STATE) ? 
                   (values[pos] == " ") : // when the value is a word the space is the end
                   ((values[pos] == "'") && (values[pos-1] != "\\")); // when the value is a string the ' is the end, except when is scaped \'

            // final of the value
            value_end = pos;

            if (cond) {
              state = NAME_STATE;
              splitValues.push([(values.slice(name_ini, name_end)).trim(), (values.slice(value_ini, value_end))]);
              name_ini = pos+1;
              name_end = value_ini = value_end = -1;
            }

            pos++;
          }
        }
      }

      // add the last pair [name,value]
      if (value_ini != -1) {
        splitValues.push([(values.slice(name_ini, name_end)).trim(), (values.slice(value_ini))]);
      }

      return splitValues;
    }
  }

  function firstLetterUppercase(str) {
    if (str) {
      return str[0].toUpperCase() + str.slice(1);
    }
    return "";
  }

  descartesJS.LessonParser = LessonParser;
})(descartesJS, babel);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  const epsilon = 0.00000001;

  class Node {
    /**
     * Nodes of a parse tree
     * @param {String} type the type of the node
     * @param {Object} value the value of the node
     */
    constructor(type, value) {
      this.sep = "";
      this.type = type;
      this.value = value;
      this.parent = null;
      this.childs = [];

      // Cached properties to avoid repetitive calculations
      this.numValue = (type === "number") ? parseFloat(value) : undefined;
      this.strValue = ((type === "string") && (typeof value === "string")) ? value.replace(/\\u0027/g, "'") : undefined;
    }

    /**
     * Get the root of the parse tree
     * @return {Node} return the root of the parse tree
     */
    getRoot() {
      let current = this;
      while (current.parent !== null) {
        current = current.parent;
      }
      return current;
    }

    /**
     * Add a child to the parse tree
     * @param {Node} child the child that want to add
     */
    addChild(child) {
      child.parent = this;
      this.childs.push(child);
    }

    /**
     * Replace the last child in the parse tree with a new node
     * @param {Node} child the new child to replace the last child in the parse tree
     */
    replaceLastChild(child) {
      const lastIndex = this.childs.length - 1;
      const lastChild = this.childs[lastIndex];

      if (lastChild) {
        lastChild.parent = null;
      }
      this.childs[lastIndex] = child;
      child.parent = this;

      return child;
    }

    /**
     * Decide if the parse tree contains a node with some value
     * @param {Node} value the value to find in the parse tree
     * @return {Boolean} return true if the value is in the parse tree or false if not
     */
    contains(value) {
      if (this.value === value) {
        return true;
      }
      const len = this.childs.length;
      for (let i=0; i<len; i++) {
        if (this.childs[i].contains(value)) {
          return true;
        }
      }
      return false;
    }

    /**
     * Converts a parse tree with an equal operator as principal operator in a parse tree with a minus operator as a principal operator
     * @return {Node} return a new parse tree with the conversion of the principal operator
     */
    equalToMinus() {
      if (this.type === "compOperator") {
        this.type = "operator";
        this.value = "-";

        const root = new Node("compOperator", "==");
        root.addChild(this);
        root.addChild(new Node("number", "0"));

        const newRoot = this.getRoot();
        newRoot.setAllEvalFun();

        return newRoot;
      }

      return this;
    }

    /**
     * Get the children of a parenthesis expression
     */
    getChildren() {
      if ((this.type === "(expr)") || (this.type === "[expr]")) {
        if (this.childArray) {
          return this.childArray;
        }

        const childArray = [];
        const childs = this.childs;
        const len = childs.length;

        for (let i=0; i<len; i++) {
          const c_i = childs[i];
          if ((c_i.type === "square_bracket") || (c_i.type === "parentheses")) {
            const subChilds = c_i.childs;
            const subLen = subChilds.length;
            for (let j=0; j<subLen; j++) {
              childArray.push(subChilds[j]);
            }
          }
        }

        this.childArray = childArray;
        return childArray;
      }

      return null;
    }

    /**
     * Register the evaluation functions to all the nodes in the tree
     */
    setAllEvalFun() {
      this.setEvalFun();
      const childs = this.childs;
      const len = childs.length;
      for (let i=0; i<len; i++) {
        childs[i].setAllEvalFun();
      }
    }

    /**
     * Set the appropriate evaluate function for the node
     */
    setEvalFun() {
      const type = this.type;
      const val = this.value;

      // number (Precompute its numerical value just once)
      if (type === "number") {
        this.numValue = parseFloat(val);
        this.evaluate = eval_number;
      }

      // string (Precompute the unescaped string once)
      else if (type === "string") {
        this.strValue = (typeof val === "string") ? val.replace(/\\u0027/g, "'") : val;
        this.evaluate = eval_string;
      }

      else if (type === "identifier") {
        const cLen = this.childs.length;

        // variable
        if (cLen === 0) {
          this.evaluate = eval_variable;
        }
        else {
          const firstChild = this.childs[0];
          if (firstChild.type === "square_bracket") {
            // vector or matrix
            this.evaluate = (firstChild.childs.length === 1) ? eval_vector : eval_matrix;
          }
          // function
          else if (firstChild.type === "parentheses") {
            this.evaluate = eval_function;
          }
        }
      }

      // operator
      else if (type === "operator") {
        switch (val) {
          case ("+"): 
            this.evaluate = operator_sum;
          break;
          case ("-"):
            this.evaluate = operator_subtraction;
          break;
          case ("*"):
            this.evaluate = operator_multiplication;
          break;
          case ("/"):
            this.evaluate = operator_division;
          break;
          case ("%"):
            this.evaluate = operator_modulus;
          break;
          case ("^"):
            this.evaluate = operator_exponentiation;
          break;
        }
      }

      // comparison operator
      else if (type === "compOperator") {
        switch (val) {
          case ("<"):
            this.evaluate = compOperator_less;
          break;
          case ("<="):
            this.evaluate = compOperator_less_equal;
          break;
          case (">"):
            this.evaluate = compOperator_greater;
          break;
          case (">="):
            this.evaluate = compOperator_greater_equal;
          break;
          case ("=="):
            this.evaluate = compOperator_equal;
          break;
          case ("!="):
            this.evaluate = compOperator_not_equal;
          break;
        }
      }

      // boolean operator
      else if (type === "boolOperator") {
        switch (val) {
          case ("&"):
            this.evaluate = boolOperator_and;
          break;
          case ("|"):
            this.evaluate = boolOperator_or;
          break;
          case ("!"):
            this.evaluate = boolOperator_not;
          break;
        }
      }

      // conditional
      else if (type === "conditional") {
        this.evaluate = eval_conditional;
      }

      // sign
      else if (type === "sign") {
        this.evaluate = (val === "sign+") ? eval_sign_plus : eval_sign_minus;
      }

      // parentheses
      else if (type === "parentheses") {
        this.evaluate = eval_parentheses;
      }

      // expression of the type (x,y) or [x,y]
      else if (type === "(expr)" || type === "[expr]") {
        this.evaluate = eval_expression_par_square;
      }

      // assignation
      else if (type === "assign") {
        const ide = this.childs[0];
        const pos = ide.childs[0] ? ide.childs[0].childs : null;

        if (ide.childs.length === 1 && ide.childs[0].type === "square_bracket") {
          // vector assignation
          if (pos.length === 1) {
            this.evaluate = eval_vector_assign;
          }
          // matrix assignation
          else if (pos.length === 2) {
            this.evaluate = eval_matrix_assign;
          }
        }
        else {
          this.evaluate = eval_assign;
        }
      }
    }

    /**
     * Used only when debug
     */
    // toString() {
    //   let str = "tipo: " + this.type + ", valor: " + this.value + "\n";

    //   this.sep = "   " + ((this.parent) ? (this.parent.sep) : "");
    //   for (let i=0, l=this.childs.length; i<l; i++) {
    //     str += this.sep +this.childs[i].toString();
    //   }

    //   return str;
    // }
  }

  /**
   * 
   */
  function eval_number() {
    // Fast-return of precomputed value
    return (this.numValue !== undefined) ? this.numValue : (this.numValue = parseFloat(this.value));
  }

  /**
   * 
   */
  function eval_string() {
    // Fast-return of precomputed value
    return (this.strValue !== undefined) ? this.strValue : (this.strValue = this.value.replace(/\\u0027/g, "'"));
  }

  /**
   * 
   */
  function eval_variable(evaluator, getMatrix) {
    const variableValue = evaluator.variables[this.value];

    // most variables are numeric scalars
    if (typeof variableValue === "number") {
      return variableValue;
    }

    // Descartes auxiliary variable
    if ((variableValue !== null) && (typeof variableValue === "object") && (variableValue.length === undefined)) {
      return variableValue.evaluate(evaluator);
    }

    if (variableValue === undefined) {
      if (getMatrix || (evaluator.matrices[this.value] !== undefined)) {
        const mat = evaluator.matrices[this.value];
        return (mat !== undefined) ? mat : 0;
      }
      const vec = evaluator.vectors[this.value];
      return (vec !== undefined) ? vec : 0;
    }

    return variableValue;
  }

  function eval_vector(evaluator) {
    try {
      const value = evaluator.getVector(
        this.value,
        this.childs[0].childs[0].evaluate(evaluator)
      );
      return (value !== undefined) ? value : 0;
    } catch (e) {
      return 0;
    }
  }

  function eval_matrix(evaluator) {
    try {
      const idxNode = this.childs[0].childs;
      const value = evaluator.getMatrix(
        this.value,
        idxNode[0].evaluate(evaluator),
        idxNode[1].evaluate(evaluator)
      );
      return (value !== undefined) ? value : 0;
    } catch (e) {
      return 0;
    }
  }

  /**
   * 
   */
  function eval_function(evaluator) {
    const fn = evaluator.functions[this.value];
    const argNodes = this.childs[0].childs;
    const len = argNodes.length;

    if (len === 1) {
      return fn.call(evaluator, argNodes[0].evaluate(evaluator));
    }
    if (len === 2) {
      return fn.call(evaluator, argNodes[0].evaluate(evaluator), argNodes[1].evaluate(evaluator));
    }
    if (len === 0) {
      return fn.call(evaluator);
    }

    // indexed loop without using .map() for functions with 3 or more parameters
    const args = new Array(len);
    for (let i=0; i<len; i++) {
      args[i] = argNodes[i].evaluate(evaluator);
    }
    return fn.apply(evaluator, args);
  }

  /**
   * 
   */
  function operator_sum(evaluator) {
    const op1 = this.childs[0].evaluate(evaluator, true);
    const op2 = this.childs[1].evaluate(evaluator, true);

    // both are numbers
    if ((typeof op1 === "number") && (typeof op2 === "number")) {
      return op1 + op2;
    }
    // matrix operation
    if ((op1.type === "matrix") && (op2.type === "matrix")) {
      return sumMatrix(op1, op2);
    }
    // native JS handling for strings and conversions
    return op1 + op2;
  }

  /**
   * 
   */
  function operator_subtraction(evaluator) {
    const op1 = this.childs[0].evaluate(evaluator, true);
    const op2 = this.childs[1].evaluate(evaluator, true);

    // both are numbers
    if ((typeof op1 === "number") && (typeof op2 === "number")) {
      return op1 - op2;
    }
    // matrix operation
    if ((op1.type === "matrix") && (op2.type === "matrix")) {
      return subtractMatrix(op1, op2);
    }
    // native JS handling for strings and conversions
    return op1 - op2;
  }

  /**
   * 
   */
  function operator_multiplication(evaluator) {
    const op1 = this.childs[0].evaluate(evaluator, true);
    const op2 = this.childs[1].evaluate(evaluator, true);

    // both are numbers
    if ((typeof op1 === "number") && (typeof op2 === "number")) {
      return op1 * op2;
    }
    // matrix operation
    if ((op1.type === "matrix") && (op2.type === "matrix")) {
      return multiplicationMatrix(op1, op2);
    }
    // native JS handling for strings and conversions
    return op1 * op2;
  }

  /**
   * 
   */
  function operator_division(evaluator) {
    const op1 = this.childs[0].evaluate(evaluator, true);
    const op2 = this.childs[1].evaluate(evaluator, true);

    // both are numbers
    if ((typeof op1 === "number") && (typeof op2 === "number")) {
      return op1 / op2;
    }
    // matrix operation
    if ((op1.type === "matrix") && (op2.type === "matrix")) {
      return divisionMatrix(op1, op2);
    }
    // native JS handling for strings and conversions
    return op1 / op2;
  }

  /**
   * 
   */
  function operator_modulus(evaluator) {
    const op1 = this.childs[0].evaluate(evaluator);
    const op2 = this.childs[1].evaluate(evaluator);
    return op1 - Math.floor(op1 / op2) * op2;
  }

  /**
   * 
   */
  function operator_exponentiation(evaluator) {
    const op1 = this.childs[0].evaluate(evaluator);
    const op2 = this.childs[1].evaluate(evaluator);
    return (op2 >= 0) ? calcExp(op1, op2) : 1/calcExp(op1, -op2);
  }

  /**
   * 
   */
  function compOperator_less(evaluator) {
    return (this.childs[0].evaluate(evaluator) < this.childs[1].evaluate(evaluator)) ? 1 : 0;
  }

  /**
   * 
   */
  function compOperator_less_equal(evaluator) {
    return (this.childs[0].evaluate(evaluator) <= this.childs[1].evaluate(evaluator)) ? 1 : 0;
  }

  /**
   * 
   */
  function compOperator_greater(evaluator) {
    return (this.childs[0].evaluate(evaluator) > this.childs[1].evaluate(evaluator)) ? 1 : 0;
  }

  /**
   * 
   */
  function compOperator_greater_equal(evaluator) {
    return (this.childs[0].evaluate(evaluator) >= this.childs[1].evaluate(evaluator)) ? 1 : 0;
  }

  /**
   * 
   */
  function compOperator_equal(evaluator) {
    const op1 = this.childs[0].evaluate(evaluator);
    const op2 = this.childs[1].evaluate(evaluator);

    // number comparison use an epsilon
    if ((typeof op1 === "number") && (typeof op2 === "number")) {
      return +(Math.abs(op1 - op2) < epsilon);
    }
    return +(op1 === op2);
  }

  /**
   * 
   */
  function compOperator_not_equal(evaluator) {
    const op1 = this.childs[0].evaluate(evaluator);
    const op2 = this.childs[1].evaluate(evaluator);

    // number comparison use an epsilon
    if ( (typeof(op1) == "number") && (typeof(op2) == "number") ) {
      return +(Math.abs(op1 - op2) >= epsilon);
    }
    return +(op1 !== op2);
  }

  /**
   * 
   */
  function boolOperator_and(evaluator) {
    if (this.childs[0].evaluate(evaluator)) {
      return this.childs[1].evaluate(evaluator) ? 1 : 0;
    }
    return 0;
  }

  /**
   * 
   */
  function boolOperator_or(evaluator) {
    if (this.childs[0].evaluate(evaluator)) {
      return 1;
    }
    return this.childs[1].evaluate(evaluator) ? 1 : 0;
  }

  /**
   * 
   */
  function boolOperator_not(evaluator) {
    return +(!(this.childs[0].evaluate(evaluator)));
  }

  /**
   * 
   */
  function eval_conditional(evaluator) {
    return this.childs[0].evaluate(evaluator) > 0
      ? this.childs[1].evaluate(evaluator)
      : (this.childs[2] ? this.childs[2].evaluate(evaluator) : 0);
  }

  /**
   * 
   */
  function eval_sign_plus(evaluator) {
    return this.childs[0].evaluate(evaluator);
  }

  /**
   * 
   */
  function eval_sign_minus(evaluator) {
    return -this.childs[0].evaluate(evaluator);
  }

  /**
   * 
   */
  function eval_parentheses(evaluator, getMatrix) {
    return this.childs[0].evaluate(evaluator, getMatrix);
  }

  /**
   * 
   */
  function eval_expression_par_square(evaluator) {
    const childs = this.childs;
    if ((childs.length === 1) && (childs[0].childs.length === 1) && (this.type === "(expr)")) {
      return childs[0].childs[0].evaluate(evaluator);
    }

    const lenI = childs.length;
    const result = new Array(lenI);
    for (let i=0; i<lenI; i++) {
      const subChilds = childs[i].childs;
      const lenJ = subChilds.length;
      const subResult = new Array(lenJ);
      for (let j=0; j<lenJ; j++) {
        subResult[j] = subChilds[j].evaluate(evaluator);
      }
      result[i] = subResult;
    }
    return result;
  }

  /**
   * 
   */
  function eval_vector_assign(evaluator) {
    const ide = this.childs[0];
    const expr = this.childs[1];
    const pos = ide.childs[0] ? ide.childs[0].childs : null;
    const assignation = expr.evaluate(evaluator);
    evaluator.setVector(ide.value, pos[0].evaluate(evaluator), assignation);
    return assignation;
  }

  /**
   * 
   */
  function eval_matrix_assign(evaluator) {
    const ide = this.childs[0];
    const expr = this.childs[1];
    const pos = ide.childs[0] ? ide.childs[0].childs : null;
    const assignation = expr.evaluate(evaluator);
    evaluator.setMatrix(ide.value, pos[0].evaluate(evaluator), pos[1].evaluate(evaluator), assignation);
    return assignation;
  }

  /**
   * 
   */
  function eval_assign(evaluator) {
    const ide = this.childs[0];
    const expr = this.childs[1];
    const assignation = expr.evaluate(evaluator);

    if (!assignation || (assignation.type !== "matrix")) {
      const currentVar = evaluator.variables[ide.value];
      if (typeof currentVar !== "object") {
        evaluator.variables[ide.value] = assignation;
        return assignation;
      }
    }

    // the assignation is a matrix
    else {
      evaluator.matrices[ide.value] = assignation;
      return assignation;
    }

    return 0;
  }

  /**
   * 
   */
  function calcExp(x, y) {
    if (y === 0) {
      return 1;
    }
    if (y < 0) {
      return NaN;
    }
    if ((x >= 0) || (Math.floor(y) === y)) {
      return Math.pow(x, y);
    }
    if (x < 0) {
      const yinv = 1 / y;
      const q = Math.floor(yinv);
      if ((q === yinv) && (q % 2 === 1)) {
        return -Math.pow(-x, y);
      }
    }
    return NaN;
  }

  /**
   * 
   */
  function createMatrix(rows, cols) {
    const mat = new Array(cols);
    mat.type = "matrix";
    mat.rows = rows;
    mat.cols = cols;

    for (let j=0; j<cols; j++) {
      mat[j] = new Array(rows).fill(0);
    }

    return mat;
  }

  /**
   * 
   */
  function sumMatrix(op1, op2) {
    const rows = op1.rows;
    const cols = op1.cols;
    const mat = createMatrix(rows, cols);

    for (let j=0; j<rows; j++) {
      for (let i=0; i<cols; i++) {
        mat[i][j] = op1[i][j] + op2[i][j];
      }
    }

    return mat;
  }

  /**
   * 
   */
  function subtractMatrix(op1, op2) {
    const rows = op1.rows;
    const cols = op1.cols;
    const mat = createMatrix(rows, cols);

    for (let j=0; j<rows; j++) {
      for (let i=0; i<cols; i++) {
        mat[i][j] = op1[i][j] - op2[i][j];
      }
    }

    return mat;
  }

  /**
   * 
   */
  function multiplicationMatrix(op1, op2) {
    const rows = op1.rows;
    const cols = op1.cols;
    const mat = createMatrix(rows, cols);

    for (let j=0; j<rows; j++) {
      for (let i=0; i<cols; i++) {
        let sum = 0;
        for (let k=0; k<cols; k++) {
          sum += op1[k][j] * op2[i][k];
        }
        mat[i][j] = sum;
      }
    }

    return mat;
  }

  /**
   * 
   */
  function minor(I, J, T) {
    const len = T.length - 1;
    const M = createMatrix(len, len);

    for (let i=0; i<len; i++) {
      const srcI = (i < I) ? i : i + 1;
      for (let j=0; j<len; j++) {
        const srcJ = (j < J) ? j : j + 1;
        M[i][j] = T[srcI][srcJ];
      }
    }

    return M;
  }

  /**
   * 
   */
  function determinant(T) {
    if (T.cols > 1) {
      let D = 0;
      let s = 1;
      const cols = T.cols;
      for (let j=0; j<cols; j++) {
        D += s * T[0][j] * determinant(minor(0, j, T));
        s = -s;
      }
      return D;
    }
    return T[0][0];
  }

  /**
   * 
   */
  function inverseMatrix(T) {
    const len = T.length;
    const S = createMatrix(len, len);
    const det = determinant(T);

    if (det === 0) {
      return 0;
    }

    let s = 1/det;
    if (len > 1) {
      for (let i=0; i<len; i++) {
        let t = s;
        for (let j=0; j<len; j++) {
          S[j][i] = t * determinant(minor(i, j, T));
          t = -t;
        }
        s = -s;
      }
    } else {
      S[0][0] = s;
    }

    return S;
  }

  /**
   * 
   */
  function divisionMatrix(op1, op2) {
    const inverse = inverseMatrix(op2);

    if (inverse === 0) {
      return createMatrix(op1.rows, op1.cols);
    }
    return multiplicationMatrix(op1, inverse);
  }

  descartesJS.Node = Node;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let tokens;
  let result;
  let pipeStringDelimiterRegExp = /\|/g;
  let pipeAsteriskLeftRegExp = /\|\*/g;
  let pipeAsteriskRightRegExp = /\*\|/g;

  const isDigit = (char) => {
    return (char >= "0") && (char <= "9");
  }
  const isLetter = (char) => {
    return (char == "_") || (char.toLowerCase() !== char.toUpperCase());
  }

  /**
   * 
   */
  class Tokenizer {
    /**
     * Descartes tokenizer
     */
    constructor() { }

    /**
     * 
     */
    tokenize(input="") {
      input = input.trim();

      if (input == "") {
        return [];
      }

      if (input) {
        input = input
        // change the values in UTF of the form \u##
        .replace(/\\u(\S+) /g, (str, hex) => {
          if ((!hex.startsWith("{")) && (parseInt(hex, 16) !== 39)) {
            return String.fromCharCode(parseInt(hex, 16));
          }
          return str; 
        })
        // super index numbers codified with &sup#;
        .replace(/\&sup(.+?);/g, "^$1 ")
        // single quotation marks
        .replace(/&squot;/g, "'").replace(/&squot/g, "'");

        // replace the pipes used like string marks
        if (input.includes("=|*")) {
          input = input.replace(pipeAsteriskLeftRegExp, "'").replace(pipeAsteriskRightRegExp, "'");
        }
        // replace the pipes used like string marks
        if (input.includes("=|")) {
          input = input.replace(pipeStringDelimiterRegExp, "'");
        }

        if ((input.startsWith("|")) && (input.endsWith("|"))) {
          input = input.slice(1, -1);
        }
      }

      tokens = [];
      let cursor = 0;
      let char;
      let nextChar;
      let lastToken;

      while (cursor < input.length) {
        char = input[cursor];
        nextChar = input[cursor+1];

        // square brackets
        if ((char == "[") || (char == "]")) {
          tokens.push({ type: "square_bracket", value: char });
          cursor++;
          continue;
        }

        // parentheses
        if ((char == "(") || (char == ")")) {
          lastToken = tokens[tokens.length-1];

          if ((char == "(") && (lastToken) && (lastToken.type == "number")) {
            tokens.push({ type: "operator", value: "*" });
          }

          tokens.push({ type: "parentheses", value: char });
          cursor++;
          continue;
        }

        // separator
        if (char == ",") {
          tokens.push({ type: "separator", value: char });
          cursor++;
          continue;
        }

        // comments
        if ((char == "/") && (nextChar == char)) {
          break;
        }

        // operator
        // \u00f7 = ÷
        // \u2212 = −
        // \u00b7 = ·
        // \u00d7 = ×
        if (("%^+-*/\u00F7\u2212\u00b7\u00D7").includes(char)) {
          tokens.push({ type: "operator", value: char.replace(/\u00f7/g, "/").replace(/\u2212/g, "-").replace(/\u00b7|\u00d7/g, "*") });
          cursor++;
          continue;
        }
        if ((char == "²") || (char == "³")) {
          tokens.push({ type: "operator", value: "^" });
          tokens.push({ type: "number", value: (char == "²") ? "2" : "3" });
          cursor++;
          continue;
        }

        // string
        if (char == "'") {
          let val = "";
          cursor++;
          while ((cursor < input.length) && (input[cursor] != char)) {
            val += input[cursor];
            cursor++;
          }
          cursor++;
          tokens.push({ type: "string", value: val });
          continue;
        }

        // comparison
        if (nextChar == "=") {
          if (("=!<>").includes(char)) {
            tokens.push({ type: "compOperator", value: `${char}=` });
            cursor += 2;
            continue;
          }
        }
        if ((char == "<") || (char == ">") || (char == "#")) {
          tokens.push({ type: "compOperator", value: (char == "#") ? "!=" : char });
          cursor++;
          continue;
        }

        // equal (assign)
        if ((char === "=") && (nextChar != "=")) {
          tokens.push({ type: "assign", value: char });
          cursor++;
          continue;
        }
        if ((char == ":") && (nextChar == "=")) {
          tokens.push({ type: "assign", value: ":=" });
          cursor += 2;
          continue;
        }

        // booleans
        if (
          ((char == "&") && (nextChar == char)) || 
          ((char == "|") && (nextChar == char))
        ) {
          tokens.push({ type: "boolOperator", value: char });
          cursor+=2;
          continue;
        }
        if (("&|!~").includes(char)) {
          tokens.push({ type: "boolOperator", value: (char == "~") ? "!" : char });
          cursor++;
          continue;
        }

        // conditional
        if ((char == "?") || (char == ":")) {
          tokens.push({ type: "conditional", value: char });
          cursor++;
          continue;
        }

        // number
        if (isDigit(char) || ((char == ".") && isDigit(nextChar))) {
          let val = "";
          let hasDot = false;
          let current;
          while (cursor < input.length) {
            current = input[cursor];
            if (isDigit(current)) {
              val += current;
            }
            else if ((current == ".") && !hasDot) {
              hasDot = true;
              val += current;
            }
            else {
              break;
            }
            cursor++;
          }
          tokens.push({ type: "number", value: val });
          continue;
        }

        // final of expression
        if (char == ";") {
          // tokens.push({ type: "final_of_expression", value: ";" })
          cursor++;
          continue;
        }

        // identifier
        if (isLetter(char)) {
          lastToken = tokens[tokens.length-1];
          let val = "";
          while ((cursor < input.length) && (isLetter(input[cursor]) || isDigit(input[cursor]) || (input[cursor] == "."))) {
            val += input[cursor];
            cursor++;
          }

          if ((lastToken) && (lastToken.type == "number")) {
            tokens.push({ type: "operator", value: "*" });
          }

          if (val != "rnd") {
            tokens.push({ type: "identifier", value: val });
          }
          else {
            tokens.push({ type: "identifier", value: "random" });
            tokens.push({ type: "parentheses", value: "(" });
            tokens.push({ type: "parentheses", value: ")" });
          }
          continue;
        }

        // white spaces
        if (char.trim().length == 0) {
          cursor++;
          continue;
        }

        descartesJS.DEBUG.setError(descartesJS.DEBUG.EXPRESSION, input);
        // console.info(`Error, símbolo no conocido 《${char}》`);
        cursor++;
      }

      return tokens;
    }

    /**
     * Auxiliary function for the macros that take a list of tokens and get a string representation
     * @param {Array<Object>} tokens the tokens to be flat
     * @return {String} return a string representation of the tokens
     */
    flatTokens(tokens=[], prefix="") {
      result = "";

      for (let token of tokens) {
        if (token.type == "string") {
          result += `&squot;${token.value}&squot;`;
        }
        else if ((token.type == "identifier") && (!descartesJS.reservedIds.includes(token.value))) {
          result += (prefix + token.value);
        }
        else {
          result += token.value;
        }
      }

      return result;
    }
  }

  descartesJS.Tokenizer = Tokenizer;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  descartesJS.reservedIds = [
    "_", "_NUM_MAX_ITE_ALG_", "rnd", "pi", "π", "e", "Infinity", "isTouch", "esTáctil", "device", "dispositivo", "screenOrientation", "screenWidth", "screenHeight", "sqr", "sqrt", "raíz", "exp", "log", "log10", "abs", "ent", "sgn", "ind", "sin", "sen", "cos", "tan", "cot", "sec", "csc", "sinh", "senh", "cosh", "tanh", "coth", "sech", "csch", "asin", "asen", "acos", "atan", "atan2", "floor", "piso", "ceil", "techo", "round", "redondeo", "trunc", "truncamiento", "min", "max", "_Trace_", "_Print_", "_Num_", "isNumber", "esNúmero", "random", "aleatorio", "_Stop_Audios_", "parent.set", "parent.update", "parent.exec", "toFixed", "_NumToStr_", "_NumACadena_", "charAt", "_charAt_", "_letraEn_", "substring", "_substring_", "_subcadena_", "strLength", "_length_", "_longitud_", "indexOf", "_indexOf_", "índiceDe", "lastIndexOf", "replace", "_replace_", "_reemplazar_", "toLowerCase", "toUpperCase", "trim", "_Load_", "_GetValues_", "_GetMatrix_", "_MatrixToStr_", "_StrToMatrix_", "_GetVector_", "_VectorToStr_", "_StrToVector_", "_ExecStr_", "_ExecBlock_", "_Save_", "_SaveSpace_", "_Open_", "_SaveState_", "_OpenState_", "_AnchoDeCadena_", "_strWidth_", "R", "G", "B", "_Rojo_", "_Red_", "_Verde_", "_Green_", "_Azul_", "_Blue_", "HSV2RGB", "DJS.typeof", "DJS.squote", "DJS.comma", "DJS.w", "DJS.h", "clamp", "acotar"
  ];

  const parenthesesType = "parentheses";
  const squareBracketType = "square_bracket";
  const assignType = "assign";
  const compOperatorType = "compOperator";
  const identifierType = "identifier";
  const operatorType = "operator";
  const boolOperatorType = "boolOperator";
  const conditionalType = "conditional";
  const signType = "sign";
  const numberType = "number";
  const stringType = "string";
  const string_166 = "\u00A6"; // Carácter '¦' (Broken Bar)

  class Parser {
    /**
     * Descartes parser
     */
    constructor(evaluator) {
      this.evaluator = evaluator;
      this.tokenizer = new descartesJS.Tokenizer();
      this.vectors = {};
      this.matrices = {};
      this.variables = {};
      this.functions = {};
      this.definitions = {};

      this.registerDefaultValues();
      if (this.registerExternalValues) {
        this.registerExternalValues();
      }
    }

    /**
     * Function that parses a string
     * @param {String} input the input to parse
     * @param {Boolean} assignation identify if the input is treated like an assignation
     * @return {Node} return a parse tree from the parses input
     */
    parse(input="", assignation) {
      const tokens = this.tokenizer.tokenize(input);

      // tokens is an empty array
      if (tokens.length == 0) {
        return null;
      }

      let lastNode = null;
      let isAssignation = !assignation || false;

      let openParenthesis = 0;
      let openSquareBracket = 0;
      let openConditional = 0;

      const len = tokens.length;

      for (let i=0; i<len; i++) {
        const tokens_i = tokens[i];
        let tokens_i_value = tokens_i.value;
        let tokens_i_type = tokens_i.type;
        const nextToken = tokens[i + 1];

        ////////////////////////////////////////////////////////////////////////////////
        // verify if the variables exist
        ////////////////////////////////////////////////////////////////////////////////
        if (tokens_i_type === identifierType) {
          // the identifier is a function
          if (nextToken && (nextToken.type === parenthesesType) && (nextToken.value === "(")) {
            // check if the function exist, if not create an empty function with return value 0
            if (this.functions[tokens_i_value] === undefined) {
              this.functions[tokens_i_value] = () => 0;
            }
          }
          // the identifier is a vector or a matrix
          else if (nextToken && (nextToken.type === squareBracketType) && (nextToken.value === "[")) {
            const tokenAfterNext = tokens[i + 3];
            // vector
            if (tokenAfterNext && tokenAfterNext.type === squareBracketType && tokenAfterNext.value === "]") {
              // check if the vector exist, if not create an 3 length vector with zero values
              if (this.vectors[tokens_i_value] === undefined) {
                this.vectors[tokens_i_value] = [0, 0, 0];
              }
            }
            // matrix
            else {
              // check if the matrix exist, if not create an 3x3 matrix with zero values
              if (this.matrices[tokens_i_value] === undefined) {
                this.matrices[tokens_i_value] = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
              }
            }
          }

          // the identifier is a variable
          else if (tokens_i_value.indexOf(".") !== -1) {
            const scrollable = tokens_i_value.match(/(\w*)(?:\.mouse_x|\.mouse_y|\.mouse_pressed|\.mouse_clicked|\.clic_izquierdo)$/);
            if (scrollable) {
              this.variables[scrollable[1] + ".DJS_NO_FIXED"] = 1;
            }
          }
        }

        ////////////////////////////////////////////////////////////////////////////////
        // assignation (one equal sign)
        ////////////////////////////////////////////////////////////////////////////////
        if ((tokens_i_type === assignType) && isAssignation && (tokens_i_value !== ":=")) {
          tokens_i_type = compOperatorType;
          tokens_i_value = "==";
        }

        if (tokens_i_type === assignType) {
          const node = new descartesJS.Node(tokens_i_type, tokens_i_value);

          // the tree is not empty
          if (lastNode !== null) {
            isAssignation = true;

            // the last element of the tree is an identifier
            if (lastNode.type === identifierType) {
              if (lastNode.parent) {
                lastNode.parent.replaceLastChild(node);
              }
              node.addChild(lastNode);
              lastNode = node;
            }
            
            // the last element of the tree is a square bracket
            else if (lastNode.type === squareBracketType) {
              node.addChild(lastNode.parent);
              lastNode = node;
            }

            // otherwise
            else {
              node.type = compOperatorType;
              node.value = "==";

              // find an element in the tree having a higher precedence to the node to be added
              const nodePrec = getPrecedence(node.value);
              while (lastNode.parent && (getPrecedence(lastNode.parent.value) >= nodePrec)) {
                lastNode = lastNode.parent;
              }

              // if can find an ancestor in the tree having a higher precedence
              if (lastNode.parent) {
                lastNode.parent.replaceLastChild(node);
                node.addChild(lastNode);
                lastNode = node;
              }

              // reached the root
              else {
                node.addChild(lastNode);
                lastNode = node;
              }
            }
          }
          
          // do not have last element
          else {
            showError(1, input, tokens_i_value, tokens_i_type);
            break;
          }

          // continue with the next token
          continue;
        }

        ////////////////////////////////////////////////////////////////////////////////
        // Parentheses, function, vectors and matrices
        ////////////////////////////////////////////////////////////////////////////////
        // open parentheses and open square brackets
        if (
          ((tokens_i_type === parenthesesType) && (tokens_i_value === "(")) ||
          ((tokens_i_type === squareBracketType) && (tokens_i_value === "[")
        )) {
          const node = new descartesJS.Node(tokens_i_type, tokens_i_value);

          if (tokens_i_value === "(") {
            openParenthesis++;
          }
          if (tokens_i_value === "[") {
            openSquareBracket++;
          }

          // the first element of the tree
          if (lastNode === null) {
            if (tokens_i_value === "(") {
              (new descartesJS.Node("(expr)", "(expr)")).addChild(node);
            }
            else {
              (new descartesJS.Node("[expr]", "[expr]")).addChild(node);
            }
            lastNode = node;
          }
          
          // the tree has some element
          else {
            // the last element of the tree is an operator, or a sign, or an open parentheses, or an open square bracket, or an identifier
            const lType = lastNode.type;
            const lVal = lastNode.value;

            if (
              (lType === operatorType) ||
              (lType === boolOperatorType) ||
              (lType === compOperatorType) ||
              (lType === conditionalType) ||
              (lType === assignType) ||
              (lType === signType) ||
              ((lType === parenthesesType) && (lVal === "(")) ||
              ((lType === squareBracketType) && (lVal === "[")) ||
              (lType === identifierType)
            ) {
              lastNode.addChild(node);
              lastNode = node;
            }

            // the last element in the tree is a close parentheses, or a close square bracket
            else if (
              ((lType === parenthesesType) && (lVal === "()")) ||
              ((lType === squareBracketType) && (lVal === "[]"))
            ) {
              lastNode.parent.addChild(node);
              lastNode = node;
            }

            // otherwise
            else {
              showError(2, input, tokens_i_value, tokens_i_type);
              break;
            }
          }

          // continue with the next token
          continue;
        }

        // close parentheses
        else if ((tokens_i_type === parenthesesType) && (tokens_i_value === ")")) {
          openParenthesis--;

          // the first element of the tree
          if (lastNode === null) {
            showError(3, input, tokens_i_value, tokens_i_type);
          }

          // the tree has some element
          else {
            // find the corresponding open parentheses
            while (lastNode && lastNode.parent && !(lastNode.value === "(" && lastNode.type === parenthesesType)) {
              lastNode = lastNode.parent;
            }

            // if find the parentheses match
            if (lastNode && lastNode.value === "(") {
              lastNode.value = "()";
            }

            // if not find the parentheses match
            else {
              showError(4, input, tokens_i_value, tokens_i_type);
              break;
            }
          }

          // continue with the next token
          continue;
        }

        // close square brackets
        else if ((tokens_i_type === squareBracketType) && (tokens_i_value === "]")) {
          openSquareBracket--;

          // the first element of the tree
          if (lastNode === null) {
            showError(5, input, tokens_i_value, tokens_i_type);
          }

          // the tree has some element
          else {
            // find the corresponding square brackets
            while (lastNode && lastNode.parent && !(lastNode.value === "[" && lastNode.type === squareBracketType)) {
              lastNode = lastNode.parent;
            }

            // if find the square brackets
            if (lastNode && lastNode.value === "[") {
              lastNode.value = "[]";
            }

            // if not find the square brackets
            else {
              showError(6, input, tokens_i_value, tokens_i_type);
              break;
            }
          }

          // continue with the next token
          continue;
        }

        ////////////////////////////////////////////////////////////////////////////////
        // Numbers, strings and identifiers
        ////////////////////////////////////////////////////////////////////////////////
        if (
          (tokens_i_type === numberType) ||
          (tokens_i_type === stringType) ||
          (tokens_i_type === identifierType)
        ) {
          const node = new descartesJS.Node(tokens_i_type, tokens_i_value);

          // the first element of the tree
          if (lastNode === null) {
            lastNode = node;
          }

          // the tree has some element
          else {
            const lType = lastNode.type;
            const lVal = lastNode.value;

            // the last element of the tree is an operator, an open parentheses, a sign or an assignation
            if (
              (lType === operatorType) ||
              (lType === compOperatorType) ||
              (lType === boolOperatorType) ||
              ((lType === parenthesesType) && (lVal === "(")) ||
              ((lType === squareBracketType) && (lVal === "[")) ||
              (lType === signType) ||
              (lType === conditionalType) ||
              (lType === assignType)
            ) {
              lastNode.addChild(node);
              lastNode = node;
            }

            // otherwise
            else {
              break;
            }
          }

          // continue with the next token
          continue;
        }

        ////////////////////////////////////////////////////////////////////////////////
        // Operators
        ////////////////////////////////////////////////////////////////////////////////
        if (
          (tokens_i_type === operatorType) ||
          (tokens_i_type === compOperatorType) ||
          (tokens_i_type === boolOperatorType)
        ) {
          const node = new descartesJS.Node(tokens_i_type, tokens_i_value);

          // the first element of the tree
          if (lastNode === null) {
            if ((tokens_i_value === "-") || (tokens_i_value === "+")) {
              node.type = signType;
              node.value = signType + tokens_i_value;
              lastNode = node;
            }

            // an operator can start an expression if is a boolean negation
            else if (tokens_i_value === "!") {
              lastNode = node;
            }

            // otherwise
            else {
              showError(8, input, tokens_i_value, tokens_i_type);
              break;
            }
          }

          // the tree has some element
          else {
            const lType = lastNode.type;
            const lVal = lastNode.value;
            const isSignCandidate = (tokens_i_value === "-") || (tokens_i_value === "+") || (tokens_i_value === "!");

            // the last element of the tree is an operator or an open parentheses and the operator is + or -
            if (
              (lType === operatorType) ||
              (lType === compOperatorType) ||
              (lType === boolOperatorType) ||
              (lType === assignType) ||
              (lType === conditionalType) ||
              ((lType === squareBracketType) && (lVal === "[") && isSignCandidate) ||
              ((lType === parenthesesType) && (lVal === "(") && isSignCandidate)
            ) {
              // sign of an expression
              if (tokens_i_value === "-" || tokens_i_value === "+") {
                node.type = signType;
                node.value = signType + tokens_i_value;
              }
              lastNode.addChild(node);
              lastNode = node;
            }

            // the last element of the tree is a number, parenthetical expression, a string or an identifier
            else if (
              (lType === numberType) ||
              ((lType === parenthesesType) && (lVal === "()")) ||
              ((lType === squareBracketType) && (lVal === "[]")) ||
              (lType === stringType) ||
              (lType === identifierType) ||
              (lType === conditionalType) ||
              (lType === assignType)
            ) {
              // find an element in the tree having a higher precedence to the node to be added
              const nodePrec = getPrecedence(node.value);
              while (lastNode.parent && getPrecedence(lastNode.parent.value) >= nodePrec) {
                lastNode = lastNode.parent;
              }

              // if can find an ancestor in the tree having a higher precedence
              if (lastNode.parent) {
                lastNode.parent.replaceLastChild(node);
                node.addChild(lastNode);
                lastNode = node;
              }

              // reached the root
              else {
                node.addChild(lastNode);
                lastNode = node;
              }
            }

            // otherwise
            else {
              showError(9, input, tokens_i_value, tokens_i_type);
              break;
            }
          }

          // continue with the next token
          continue;
        }

        ////////////////////////////////////////////////////////////////////////////////
        // Conditional
        ////////////////////////////////////////////////////////////////////////////////
        if (tokens_i_type === conditionalType) {
          const node = new descartesJS.Node(tokens_i_type, tokens_i_value);

          // the tree has some element
          if (lastNode !== null) {
            // the operator is ?
            if (node.value === "?") {
              openConditional++;

              // find an element in the tree having a higher precedence to the node to be added
              const nodePrec = getPrecedence(node.value);
              while (lastNode.parent && getPrecedence(lastNode.parent.value) > nodePrec) {
                lastNode = lastNode.parent;
              }

              // if can find an ancestor in the tree having a higher precedence
              if (lastNode.parent) {
                lastNode.parent.replaceLastChild(node);
                node.addChild(lastNode);
                lastNode = node;
              }

              // reached the root
              else {
                node.addChild(lastNode);
                lastNode = node;
              }
            }
            else {
              openConditional--;

              // find the corresponding ?
              while (lastNode && lastNode.parent && !(lastNode.value === "?" && (lastNode.type === conditionalType))) {
                lastNode = lastNode.parent;
              }

              // if can find the ?
              if (lastNode && (lastNode.value === "?")) {
                lastNode.value = "?:";
              }

              // if can not find the ?
              else {
                showError(10, input, tokens_i_value, tokens_i_type);
                break;
              }
            }
          }
          
          // last element do not exist
          else {
            showError(11, input, tokens_i_value, tokens_i_type);
            break;
          }

          // continue with the next token
          continue;
        }

        ////////////////////////////////////////////////////////////////////////////////
        // Separator (comma ,)
        ////////////////////////////////////////////////////////////////////////////////
        if (tokens_i_type === "separator") {
          // the tree has some element
          if (lastNode !== null) {
            // find in the tree an open parentheses
            while (lastNode.parent && lastNode.value !== "(" && lastNode.value !== "[") {
              lastNode = lastNode.parent;
            }
          }
          else {
            showError(12, input, tokens_i_value, tokens_i_type);
            break;
          }

          // continue with the next token
          continue;
        }

        showError(13, input, tokens_i_value, tokens_i_type);
        break;
      }

      // missing or too many parentheses or square brackets
      if (openParenthesis > 0) {
        descartesJS.DEBUG.setError(descartesJS.DEBUG.PARENTHESIS_CLOSING, input);
      }
      if (openParenthesis < 0) {
        descartesJS.DEBUG.setError(descartesJS.DEBUG.PARENTHESIS_OPENING, input);
      }
      if (openSquareBracket > 0) {
        descartesJS.DEBUG.setError(descartesJS.DEBUG.BRACKET_CLOSING, input);
      }
      if (openSquareBracket < 0) {
        descartesJS.DEBUG.setError(descartesJS.DEBUG.BRACKET_OPENING, input);
      }

      // miss the second term of the conditional
      if (openConditional !== 0) {
        descartesJS.DEBUG.setError(descartesJS.DEBUG.INCOMPLETE_IF, input);
      }

      const root = lastNode ? lastNode.getRoot() : null;
      if (root) {
        root.setAllEvalFun();
      }

      return root;
    }

    ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

    /**
     * Register the default variables and functions of Descartes
     */
    registerDefaultValues() {
      const waitTime = 1500;
      let lastTime = Date.now();
      const self = this;

      // register the default variables
      self.variables["_NUM_MAX_ITE_ALG_"] = 100000;
      self.variables["pi"] = self.variables["π"] = Math.PI;
      self.variables["e"] = Math.E;
      self.variables["Infinity"] = Infinity;
      self.variables["-Infinity"] = -Infinity;
      self.variables["isTouch"] = self.variables["esTáctil"] = +(descartesJS.hasTouchSupport);
      self.variables["device"] = self.variables["dispositivo"] = (() => {
        const ua = navigator.userAgent;
        if (/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(ua)) {
          return "tablet";
        }
        if (/Mobile|iP(hone|od)|Android|BlackBerry|IEMobile|Kindle|Silk-Accelerated|(hpw|web)OS|Opera M(obi|ini)/.test(ua)) {
          return "mobile";
        }
        return "desktop";
      })();

      // readonly variables
      Object.defineProperties(self.variables, {
        "screenOrientation": {
          get: () => (window.matchMedia("(orientation: landscape)").matches ? "landscape" : "portrait")
        },
        "screenWidth": {
          get: () => window.innerWidth
        },
        "screenHeight": {
          get: () => window.innerHeight
        }
      });
      self.variables["DJS.squote"] = "\\u0027";
      self.variables["DJS.comma"] = "\\u002C";

      // register the default functions
      const evalCache = {};
      self.functions["_Eval_"] = function(evalArgument = "") {
        if (evalArgument === "") return 0;

        // the argument is not a number
        if (typeof evalArgument !== "number") {
          // check if the string represent a number
          let strArg = String(evalArgument);
          if (strArg.includes(",")) {
            const tmpReplace = strArg.replace(",", ".");
            if (parseFloat(tmpReplace) == tmpReplace) {
              strArg = tmpReplace;
            }
          }

          if (evalCache[strArg] === undefined) {
            const hasAssign = strArg.includes(":=");

            // multiple expressions
            if (strArg.includes(";")) {
              let inStr = false;
              const valueArray = [];
              let lastIndex = 0;
              const strLen = strArg.length;

              for (let i=0; i<strLen; i++) {
                // inside or outside of a string
                if (strArg[i] === "'") {
                  inStr = !inStr;
                }

                if (!inStr && (strArg[i] === ";")) {
                  valueArray.push(strArg.slice(lastIndex, i));
                  lastIndex = i + 1;
                }
              }

              valueArray.push(strArg.slice(lastIndex));
              evalCache[strArg] = self.parse(`(${valueArray.join(")(")})`, hasAssign);
            }
            else {
              evalCache[strArg] = self.parse(strArg, hasAssign);
            }
          }

          const tmp_ret = self.evaluator.eval(evalCache[strArg]);
          return tmp_ret !== undefined ? tmp_ret : "NaN";
        }

        // if the argument is a number return the string NaN
        return "NaN";
      };

      self.functions["sqr"] = (x) => x * x;
      self.functions["sqrt"] = self.functions["raíz"] = Math.sqrt;
      self.functions["exp"] = Math.exp;
      self.functions["log"] = Math.log;
      self.functions["log10"] = Math.log10 || ((x) => Math.log(x)/Math.LN10);
      self.functions["abs"] = Math.abs;
      self.functions["ent"] = (x) => Math.trunc(parseFloat(x) + Math.sign(x) * 1e-16);
      self.functions["sgn"] = Math.sign;
      self.functions["ind"] = (x) => (x ? 1 : 0);
      self.functions["sin"] = self.functions["sen"] = Math.sin;
      self.functions["cos"] = Math.cos;
      self.functions["tan"] = Math.tan;
      self.functions["cot"] = (x) => 1/Math.tan(x);
      self.functions["sec"] = (x) => 1/Math.cos(x);
      self.functions["csc"] = (x) => 1/Math.sin(x);
      self.functions["sinh"]  = self.functions["senh"] = (Math.sinh) ? Math.sinh : (x) => (Math.exp(x)-Math.exp(-x))/2;
      self.functions["cosh"]  = (Math.cosh) ? Math.cosh : (x) => (Math.exp(x)+Math.exp(-x))/2;
      self.functions["tanh"]  = (Math.tanh) ? Math.tanh : (x) => (Math.exp(x)-Math.exp(-x))/(Math.exp(x)+Math.exp(-x));
      self.functions["coth"] = (x) => 1/self.functions.tanh(x);
      self.functions["sech"] = (x) => 1/self.functions.cosh(x);
      self.functions["csch"] = (x) => 1/self.functions.sinh(x);
      self.functions["asin"] = self.functions["asen"] = Math.asin;
      self.functions["acos"] = Math.acos;
      self.functions["atan"] = Math.atan;
      self.functions["atan2"] = Math.atan2;
      self.functions["floor"] = self.functions["piso"] = Math.floor;
      self.functions["ceil"] = self.functions["techo"] = Math.ceil;
      self.functions["round"] = self.functions["redondeo"] = Math.round;
      self.functions["trunc"] = self.functions["truncamiento"] = Math.trunc;
      self.functions["min"] = Math.min;
      self.functions["max"] = Math.max;
      self.functions["clamp"] = self.functions["acotar"] = (val, min, max) => (min < max) ? Math.max(Math.min(val, max), min) : Math.max(Math.min(val, min), max);

      self.functions["_Trace_"] = self.functions["_Print_"] = function() {
        console.info.apply(console, arguments);
        return 0;
      };

      self.functions["_Num_"] = (x) => {
        if (typeof x === "number") {
          return "NaN";
        }
        const cleanX = String(x).replace(",", ".");
        const parsed = parseFloat(cleanX);
        return parsed == cleanX ? parsed : "NaN";
      };

      self.functions["isNumber"] = self.functions["esNúmero"] = (x) => +Number.isFinite(x);

      self.functions["random"] = self.functions["aleatorio"] = (min, max) => {
        let pMin = parseFloat(min);
        let pMax = parseFloat(max);
        pMin = isNaN(pMin) ? 0 : pMin;
        pMax = isNaN(pMax) ? 1 : pMax;

        // if the min value is greater than the max value, then invert the values
        if (pMin > pMax) {
          const temp = pMin;
          pMin = pMax;
          pMax = temp;
        }
        return pMin + Math.random() * (pMax - pMin);
      };

      self.functions["_Stop_Audios_"] = () => { self.evaluator.parent.stopAudios(); };

      // if the lesson is inside a iframe then register the communication functions with the parent
      if (window.parent !== window) {
        // function to set a variable value to the parent
        self.functions["parent.set"] = (varName, value) => {
          window.parent.postMessage({ type: "set", name: varName, value: value }, "*");
          return 0;
        };

        // function to update the parent
        self.functions["parent.update"] = () => {
          window.parent.postMessage({ type: "update" }, "*");
          return 0;
        };

        // function to execute a function in the parent
        self.functions["parent.exec"] = (functionName, functionParameters) => {
          window.parent.postMessage({ type: "exec", name: functionName, value: functionParameters }, "*");
          return 0;
        };
      }

      /**
       *
       */
      self.functions["toFixed"] = self.functions["_NumToStr_"] = self.functions["_NumACadena_"] = (num, dec) => {
        const pNum = parseFloat(num);
        const validNum = isNaN(pNum) ? 0 : pNum;
        const validDec = parseInt(dec) || 0;
        return validNum.toFixed(validDec).replace(".", self.evaluator.parent.decimal_symbol);
      };

      // string functions
      self.functions["charAt"] = self.functions["_charAt_"] = self.functions["_letraEn_"] = (str, n) => {
        const s = "" + (str || "");
        const idx = parseInt(n) || 0;
        return s.charAt(idx);
      };

      self.functions["substring"] = self.functions["_substring_"] = self.functions["_subcadena_"] = (str, start, end) => {
        const s = "" + (str || "");
        const pStart = parseInt(start) || 0;
        const pEnd = parseInt(end) || 0;

        if ((pStart < 0) && (pEnd < 0)) {
          return "";
        }
        if (pStart < 0) {
          return s.substring(pEnd);
        }
        if (pEnd < 0) {
          return s.substring(pStart);
        }
        return s.substring(pStart, pEnd);
      };

      self.functions["strLength"] = self.functions["_length_"] = self.functions["_longitud_"] = (str) => ("" + (str || "")).length;

      self.functions["indexOf"] = self.functions["_indexOf_"] = self.functions["_índiceDe_"] = (str, word) => ("" + (str || "")).indexOf("" + (word || ""));

      self.functions["lastIndexOf"] = (str, word) => ("" + (str || "")).lastIndexOf("" + (word || ""));

      self.functions["replace"] = self.functions["_replace_"] = self.functions["_reemplazar_"] = (str, strTo, strWith) => {
        const s = "" + (str || "");

        // replace special characters to construct a correct regular expression
        const target = ("" + (strTo || "")).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

        // use the regular expression with a global flag
        return s.replace(new RegExp(target, "g"), "" + (strWith || ""));
      };

      self.functions["toLowerCase"] = (str) => ("" + (str || "")).toLowerCase();

      self.functions["toUpperCase"] = (str) => ("" + (str || "")).toUpperCase();

      self.functions["trim"] = (str) => ("" + (str || "")).trim();

      // read external values
      self.functions["_Load_"] = (file) => {
        if (!file) {
          return "";
        }
        const fileElement = document.getElementById(file);
        return (fileElement && (fileElement.type === "descartes/archivo")) ? fileElement.text : (descartesJS.openFile(file) || "");
      };

      self.functions["_GetValues_"] = (file, name) => {
        return self.functions._ExecBlock_(self.functions._Load_(file).replace(/&brvbar;/g, string_166), name);
      };

      self.functions["_GetMatrix_"] = (file, name) => {
        return self.functions._StrToMatrix_(self.functions._Load_(file).replace(/&brvbar;/g, string_166), name);
      };

      self.functions["_MatrixToStr_"] = (Mstr) => {
        const M = self.matrices[Mstr];
        if (!M) {
          return "";
        }

        let strM = `<${Mstr}>\\n`;
        const cols = self.evaluator.getVariable(Mstr + ".columnas_usadas") || M.cols || 0;
        const rows = self.evaluator.getVariable(Mstr + ".filas_usadas") || M.rows || 0;

        for (let i=0; i<cols; i++) {
          const rowParts = [];
          for (let j=0; j<rows; j++) {
            let val = M[i][j];
            if (val !== undefined) {
              if (typeof val === "string") {
                val = `'${val}'`;
              }
              else if (typeof val === "number") {
                val = String(Number(val.toFixed(6)));
              }
              rowParts.push(val);
            }
          }

          strM += rowParts.join(" \u00A6 ") + "\\n";
        }

        return strM + `</${Mstr}>`;
      };

      self.functions["_StrToMatrix_"] = (response, name) => {
        const values = [];
        let storeValues = false;
        let findMatrix = false;
        values.type = "matrix";

        if (response) {
          const lines = response.replace(/\r|\\r/g, "").split(/\n|\\n/);
          const len = lines.length;

          for (let i=0; i<len; i++) {
            const line = lines[i];

            // initial position of the values
            if (line.includes(`<${name}>`)) {
              findMatrix = true;
              const tmp = line.trim().split(`<${name}>`);

              if ((tmp.length === 2) && (tmp[1] !== "")) {
                values.push(tmp[1].split(string_166).map(myMapFun));
              }

              storeValues = true;
              continue;
            }

            // final position of the values
            if (line.includes(`</${name}>`)) {
              const tmp = line.trim().split(`</${name}>`);

              if ((tmp.length === 2) && (tmp[0] !== "")) {
                values.push(tmp[0].split(string_166).map(myMapFun));
              }

              storeValues = false;
              break;
            }

            // add elements in between
            if (storeValues) {
              values.push(line.split(string_166).map(myMapFun));
            }
          }

          self.matrices[name] = values;
          self.matrices[name].rows = (values[0] && values[0].length) ? values[0].length : 0;
          self.matrices[name].cols = values.length;
          self.evaluator.setVariable(name + ".filas", self.matrices[name].rows);
          self.evaluator.setVariable(name + ".columnas", self.matrices[name].cols);
        }

        return findMatrix ? "OK" : "ERROR";
      };

      self.functions["_GetVector_"] = (file, name) => self.functions._StrToVector_(self.functions._Load_(file), name);

      self.functions["_VectorToStr_"] = (Vstr) => {
        const V = self.vectors[Vstr];
        if (!V) {
          return "";
        }

        let strV = `<${Vstr}>\\n`;
        const len = self.evaluator.getVariable(`${Vstr}.long_usada`) || V._size_ || 0;

        for (let i=0; i<len; i++) {
          const val = V[i];
          if (val !== undefined) {
            strV += ((typeof val === "number") ? parseFloat(val) : val) + "\\n";
          }
          else {
            strV += 0 + "\\n";
          }
        }
        return strV + `</${Vstr}>`;
      };

      self.functions["_StrToVector_"] = (response, name) => {
        const values = [];
        let storeValues = false;
        let findVector = false;
        values.type = "vector";

        if (response) {
          const lines = response.replace(/\r|\\r/g, "").split(/\n|\\n/);
          const len = lines.length;

          for (let i=0; i<len; i++) {
            const line = lines[i];

            // initial position of the values
            if (line.includes(`<${name}>`)) {
              findVector = true;
              storeValues = true;
              continue;
            }

            // final position of the values
            if (line.includes(`</${name}>`)) {
              storeValues = false;
              break;
            }

            // add elements in between
            if (storeValues) {
              values.push(myMapFun(line));
            }
          }

          values._size_ = values.length;
          self.vectors[name] = values;
          self.evaluator.setVariable(`${name}.long`, values.length);
          self.evaluator.setVariable(`${name}.long_usada`, values.length);
        }

        return findVector ? "OK" : "ERROR";
      };

      self.functions["_ExecStr_"] = (response) => self.functions._ExecBlock_(response, "");

      self.functions["_ExecBlock_"] = (response, name) => {
        const values = [];
        let storeValues = (name === "");

        if (response) {
          const lines = response.replace(/\r|\\r/g, "").split(/\n|\\n/);
          const len = lines.length;

          for (let i=0; i<len; i++) {
            const line = lines[i];

            // initial position of the values
            if (line.includes(`<${name}>`)) {
              const tmp = line.trim().split(`<${name}>`);

              if (tmp.length === 2 && tmp[1] !== "") {
                const parts = tmp[1].split(string_166);
                for (let p=0; p<parts.length; p++) {
                  values.push(parts[p]);
                }
              }

              storeValues = true;
              continue;
            }

            // final position of the values
            if (line.includes(`</${name}>`)) {
              const tmp = line.trim().split(`</${name}>`);

              if (tmp.length === 2 && tmp[0] !== "") {
                const parts = tmp[0].split(string_166);
                for (let p=0; p<parts.length; p++) values.push(parts[p]);
              }

              storeValues = false;
              continue;
            }

            // add elements in between
            if (storeValues) {
              const parts = line.split(string_166);
              for (let p=0; p<parts.length; p++) values.push(parts[p]);
            }
          }

          const vLen = values.length;
          for (let i=0; i<vLen; i++) {
            const eqIndex = values[i].indexOf("=");

            if (eqIndex !== -1) {
              const key = values[i].slice(0, eqIndex).trim();
              const val = values[i].slice(eqIndex + 1);

              if (key !== "") {
                const pVal = parseFloat(val);

                // is a string
                if (isNaN(pVal)) {
                  self.evaluator.setVariable(key, val.trim().replace(/^'|'$/g, ""));
                }

                // is a number
                else {
                  self.evaluator.setVariable(key, pVal);
                }
              }
            }
          }
        }

        return 0;
      };

      // Saving files
      const anchor = descartesJS.newHTML("a", { target: "_blank" });
      descartesJS.newBlobContent = null;

      self.functions["_Save_"] = function(filename, data) {
        self.evaluator.parent.removeButtonClick();
        if ((Date.now() - lastTime) > waitTime) {
          lastTime = Date.now();

          document.body.appendChild(anchor);
          const blobContent = data.replace(/\\r/g, "").replace(/\\n/g, "\r\n").replace(/\\q/g, "'").replace(/\\_/g, "\\").replace(/\\br/g, "\\n");

          const blob = new Blob(["\ufeff", blobContent], { type: "text/plain;charset=utf-8" });
          const blobUrl = window.URL.createObjectURL(blob);
          anchor.setAttribute("href", blobUrl);
          anchor.setAttribute("download", filename);

          if (blobContent !== descartesJS.newBlobContent) {
            anchor.click();
            descartesJS.newBlobContent = blobContent;
          }

          anchor.remove();
          setTimeout(() => window.URL.revokeObjectURL(blobUrl), 1000);
        }
        return 0;
      };

      const anchorImg = descartesJS.newHTML("a", { target: "_blank" });

      self.functions["_SaveSpace_"] = function(filename, img) {
        self.evaluator.parent.removeButtonClick();
        if ((Date.now() - lastTime) > waitTime) {
          lastTime = Date.now();

          document.body.appendChild(anchorImg);
          anchorImg.setAttribute("href", img);
          anchorImg.setAttribute("download", filename);

          if (img !== descartesJS.newBlobContent) {
            anchorImg.click();
            descartesJS.newBlobContent = img;
          }

          anchorImg.remove();
        }
        return 0;
      };

      // Open external files
      const fileInput = descartesJS.newHTML("input", { type: "file" });

      fileInput.addEventListener("change", function(evt) {
        const files = evt.target.files;

        if (files && (files.length > 0)) {
          const reader = new FileReader();

          // read the content of the file
          reader.onload = function(e) {
            descartesJS.addExternalFileContent(files[0].name, e.target.result);

            self.evaluator.setVariable("DJS.fileName", files[0].name);
            self.evaluator.setVariable("DJS.fileContent", e.target.result);

            const tmp_fun = self.evaluator.getFunction(self._callback);
            if (tmp_fun) {
              tmp_fun.apply(self.evaluator, []);
              self.evaluator.parent.update();
            }
            // clean the input
            fileInput.value = "";
          };

          reader.readAsText(files[0]);
        }
      });

      self.functions["_Open_"] = function(callback) {
        self.evaluator.parent.removeButtonClick();
        if (Date.now() - lastTime > waitTime) {
          self._callback = callback;
          fileInput.click();
          lastTime = Date.now();
        }
        return 0;
      };

      /** */
      self.functions["_AnchoDeCadena_"] = self.functions["_strWidth_"] = (str, font, style, size) => {
        return descartesJS.getTextWidth(str, descartesJS.convertFont(`${font},${style},${size}`));
      };

      self.functions["R"] = self.functions["_Rojo_"] = self.functions["_Red_"] = (color = "") => {
        return descartesJS.toHex(("" + color).slice(0, 2)) / 255;
      };
      self.functions["G"] = self.functions["_Verde_"] = self.functions["_Green_"] = (color = "") => {
        return descartesJS.toHex(("" + color).slice(2, 4)) / 255;
      };
      self.functions["B"] = self.functions["_Azul_"] = self.functions["_Blue_"] = (color = "") => {
        return descartesJS.toHex(("" + color).slice(4, 6)) / 255;
      };

      self.functions["HSV2RGB"] = function(h, s, v) {
        if (h < 0) {
          h += 360;
        }
        h = h % 360;

        const c = v * s;
        const x = c * (1 - Math.abs((h / 60) % 2 - 1));
        const m = v - c;
        let R = 0, G = 0, B = 0;

        if (h < 60) {
          R = c;
          G = x;
        }
        else if (h < 120) {
          R = x;
          G = c;
        }
        else if (h < 180) {
          G = c;
          B = x;
        }
        else if (h < 240) {
          G = x;
          B = c;
        }
        else if (h < 300) {
          R = x;
          B = c;
        }
        else if (h < 360) {
          R = c;
          B = x;
        }

        const rHex = Math.round((R + m) * 255).toString(16).padStart(2, "0");
        const gHex = Math.round((G + m) * 255).toString(16).padStart(2, "0");
        const bHex = Math.round((B + m) * 255).toString(16).padStart(2, "0");

        return `${rHex}${gHex}${bHex}`;
      };

      self.functions["DJS.typeof"] = function(o) {
        if ((o !== null) && (typeof o === "object")) {
          if (o.rows !== undefined) {
            return "matrix";
          }
          if (o._size_ !== undefined) {
            return "vector";
          }
        }
        return typeof o;
      };
    }
  }

  /**
   * Get the precedence of an operator
   * @param {String} op the operator to get the precedence
   * @return {Number} return a number that represent the precedence
   */
  const PRECEDENCE = {
    "=": 1, ":=": 1,
    "(": 2, "[": 2, "?": 2,
    ":": 3, "?:": 3,
    "<": 5, "<=": 5, ">": 5, ">=": 5, "==": 5, "!=": 5,
    "|": 6, "+": 6, "-": 6,
    "&": 7, "/": 7, "*": 7, "sign-": 7, "sign+": 7,
    "!": 8, "%": 8,
    "^": 9
  };

  function getPrecedence(op) {
    return PRECEDENCE[op] || 9;
  }

  /**
   *
   */
  function myMapFun(x) {
    let cleaned = String(x).trim().replace(/^'|'$/g, "");
    let num = parseFloat(cleaned);
    return (!isNaN(num) && (String(num) == cleaned)) ? num : cleaned
  }

  /**
   * 
   */
  function showError(num, input, tokens_i_value, tokens_i_type) {
    console.info(`Error${num}: en la expresión 《${input}》, en el token {valor: ${tokens_i_value}, tipo: ${tokens_i_type}}`);
  }

// console.log(((new Parser).parse("(t,func(t))")).toString());
// console.log(((new Parser).parse("((Aleat=0)&(Opmult=2)|(Aleat=1)&(Opmult=3))\nVerError=(Opm_ok=0)\nPaso=(Opm_ok=1)?Paso+1:Paso")).toString());
// console.log(((new Parser).parse("3(x+2)")).toString());
// console.log(((new Parser).parse("", true)).toString());
// console.log(((new Parser).parse("3−4·5×6÷7", true)).toString());
// console.log(((new Parser).parse("literal3=b=1?nombre1+&squot;(&squot;:(b=2?nombre2+&squot;(&squot;:nombre3+&squot;(&squot;)", true)).toString());
// console.log(((new Parser).parse("bla:=1+1", true)).toString());
// console.log(((new Parser).parse("bla(n0,n1)&ble(n0,n2)", true)).toString());
// console.log(((new Parser).parse("(a:=10)+(b:=10)", true)).toString());

  descartesJS.Parser = Parser;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  class Evaluator {
    /**
     * Descartes evaluator
     * @parent {DescartesApp} parent the parent associated with the evaluator
     */
    constructor(parent) {
      this.parent = parent;
      this.parser = new descartesJS.Parser(this);
      this.variables = this.parser.variables;
      this.functions = this.parser.functions;
      this.vectors   = this.parser.vectors;
      this.matrices  = this.parser.matrices;
      this.definitions = this.parser.definitions;
    }

    /**
     * 
     */
    setDefinition(name, value) {
      this.definitions[name] = value;
    }
    /**
     * 
     */
    getDefinition(name) {
      return this.definitions[name];
    }

    /**
     * Set the value to a variable
     * @param {String} name the name of the variable to set
     * @param {Object} value the value of the variable to set
     */
    setVariable(name, value) {
      this.variables[name] = value;
    }

    /**
     * Get the value to a variable
     * @param {String} name the name of the variable to get the value
     */
    getVariable(name) {
      return this.variables[name];
    }

    /**
     * Set the value of a position in a vector
     * @param {String} name the name of the vector to set
     * @param {Number} pos the position in the vector to set
     * @param {Object} value the value of the vector to set
     */
    setVector(name, pos, value) {
      pos = (pos<0) ? 0 : Math.floor(pos);
      this.vectors[name][pos] = value;
    }

    /**
     * Get the value to a vector
     * @param {String} name the name of the vector to get the value
     */
    getVector(name, pos) {
      pos = (pos < 0) ? 0 : Math.floor(pos);
      return this.vectors[name][pos];
    }

    /**
     * Set the value of a position in a matrix
     * @param {String} name the name of the matrix to set
     * @param {Number} pos1 the row position in the matrix to set
     * @param {Number} pos2 the column position in the matrix to set
     * @param {Object} value the value of the matrix to set
     */
    setMatrix(name, pos1, pos2, value) {
      pos1 = (pos1 < 0) ? 0 : Math.floor(pos1);
      pos2 = (pos2 < 0) ? 0 : Math.floor(pos2);
      if (this.matrices[name][pos1] == undefined) {
        this.matrices[name][pos1] = [];
      }
      this.matrices[name][pos1][pos2] = value;
    }

    /**
     * Get the value to a matrix
     * @param {String} name the name of the matrix to get the value
     */
    getMatrix(name, pos1, pos2) {
      pos1 = (pos1<0) ? 0 : Math.floor(pos1);
      pos2 = (pos2<0) ? 0 : Math.floor(pos2);
      return this.matrices[name][pos1][pos2];
    }

    /**
     * Set the value to a function
     * @param {String} name the name of the function to set
     * @param {Object} value the value of the function to set
     */
    setFunction(name, value) {
      this.functions[name] = value;
    }

    /**
     * Get a function
     * @param {String} name the name of the function to get
     */
    getFunction(name) {
      return this.functions[name];
    }

    /**
     *
     */
    eval(expr) {
      return (expr) ? expr.evaluate(this) : 0;
    }
  }

  // evaluator used in a range evaluation
  descartesJS.externalEvaluator = new Evaluator();

  descartesJS.Evaluator = Evaluator;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let decimals;
  let width;
  let size;
  let color;
  let newTextStr;
  let txtEle;
  let txt;
  let pos;
  let lastPos;
  let ignoreSquareBracket;
  let charAt;
  let charAtAnt;
  let textLength;
  let evalString;

  const replace_map = {
    "\\{" : "\\curlyBracketOpen ",
    "\\}" : "\\curlyBracketClose ",
    "\\[" : "\\squareBracketOpen ",
    "\\]" : "\\squareBracketClose ",

    "\\BIG(" : "\\BIGbracketOpen ",
    "\\BIG)" : "\\BIGbracketClose ",
    "\\BIG{" : "\\BIGcurlyBracketOpen ",
    "\\BIG}" : "\\BIGcurlyBracketClose ",
    "\\BIG[" : "\\BIGsquareBracketOpen ",
    "\\BIG]" : "\\BIGsquareBracketClose ",
    "\\BIG|" : "\\BIGbar ",

    "\\Big(" : "\\BigbracketOpen ",
    "\\Big)" : "\\BigbracketClose ",
    "\\Big{" : "\\BigcurlyBracketOpen ",
    "\\Big}" : "\\BigcurlyBracketClose ",
    "\\Big[" : "\\BigsquareBracketOpen ",
    "\\Big]" : "\\BigsquareBracketClose ",
    "\\Big|" : "\\Bigbar ",

    "\\big(" : "\\bigbracketOpen ",
    "\\big)" : "\\bigbracketClose ",
    "\\big{" : "\\bigcurlyBracketOpen ",
    "\\big}" : "\\bigcurlyBracketClose ",
    "\\big[" : "\\bigsquareBracketOpen ",
    "\\big]" : "\\bigsquareBracketClose ",
    "\\big|" : "\\bigbar ",

    // "\\u0027" : "'"
  };

  const replace_regex = /(?:\\BIG|\\Big|\\big)(?:\(|\)|\{|\}|\[|\]|\|)|\\\{|\\\}|\\\[|\\\]/g;

  class TextObject {
    /**
     * A Descartes plain text (not RTF)
     * @
     * @param {DescartesApp} parent the Descartes application
     * @param {String} text the content text
     */
    constructor(parent, text) {
      this.parent = parent;
      this.evaluator = parent.evaluator;
      this.decimals = parent.decimals;
      this.fixed = parent.fixed;
      this.align  = parent.align  || "left";
      this.anchor = parent.anchor || "a_top_left"
      this.decimal_symbol = parent.parent.decimal_symbol;

      this.w = this.h = 100;

      this.hasContent = (text !== "");
      this.oldTextStr = this.oldWidth = this.oldSize = this.oldColor = this.oldPosX = this.oldPosY = this.style = null;

      // is a RTF text
      if (text.startsWith("{\\rtf")) {
        this.type = "rtfNode";
        this.text = text;
        // remove the start characters in a RTF string "{\rtf1\uc0"
        this.textNodes = descartesJS.RTFParser.parse(text.slice(10), parent.evaluator);
        this.draw = this.drawRTF;
      }
      else {
        this.text = this.parseSimpleText(
          (text || "").replace(replace_regex, (match) => {
            return replace_map[match];
          })
        );
        //this.textNodes = new descartesJS.TextNode("", "txtLineBlock", null, null);
        this.textNodes = null;
        this.draw = this.drawText;
      }
    }

    /**
     * 
     */
    drawText(ctx, fill, posX, posY, onlyUpdate) {
      decimals = this.evaluator.eval(this.decimals);
      width = this.evaluator.eval(this.parent.width);
      size = this.evaluator.eval(this.parent.font_size);
      color = ((fill) && (fill.getColor)) ? fill.getColor() : fill;

      newTextStr = this.updateTextStr();

      if (
        (this.oldTextStr != newTextStr) || 
        (this.oldWidth   != width) || 
        (this.oldColor   != color) ||
        (this.oldSize    != size)  ||// font size
        (onlyUpdate)
      ) {
        if (this.style == null) {
          this.style = new descartesJS.TextStyle({ 
            size: size,
            family: this.parent.font_family || "arial",
            italic: this.parent.italics || false,
            bold: this.parent.bold || false,
            color: color,
            align: this.align,
            border: this.parent.border,
            border_size: this.parent.border_size,
            shadowBlur: this.parent.shadowBlur,
            shadowOffsetX: this.parent.shadowOffsetX,
            shadowOffsetY: this.parent.shadowOffsetY,
            shadowColor: this.parent.shadowColor || "transparent",
          });
        }
        if ((this.oldColor != color) || (this.oldSize != size)) {
          this.style.color = color;
          this.style.size = size;
        }

        this.textNodes = descartesJS.DescarTeXParser.parse(newTextStr, this.evaluator, this.style);
        this.textNodes.update(posX, posY, decimals, this.fixed, this.align, this.anchor, color, width);
      }
      else if (
        (this.oldPosX != posX) || 
        (this.oldPosY != posY)
      ) {
        this.textNodes.update(posX, posY, decimals, this.fixed, this.align, this.anchor, color, width);
      }

      if (!onlyUpdate) {
        this.textNodes.draw(ctx);
      }
      this.oldTextStr = newTextStr;
      this.oldWidth = width;
      this.oldSize = size;
      this.oldColor = color;
      this.oldPosX = posX;
      this.oldPosY = posY;
    }

    /**
     * 
     */
    updateTextStr() {
      // escape { } and [ ]
      newTextStr = this.textToString(this.text, decimals, this.fixed).replace(replace_regex, (match) => {
        return replace_map[match];
      });

      // check if the newTextStr contains an expression []
      if (newTextStr.includes("[")) {
        newTextStr = this.textToString(this.parseSimpleText(newTextStr), decimals, this.fixed);
      }

      return newTextStr;
    }

    /**
     * 
     */
    getTextMetrics(ctx) {
      if (this.textNodes == null) {
        this.drawText(ctx, this.oldColor, this.oldPosX, this.oldPosY, true);
      }
      return this.textNodes.metrics;
    }

    /**
     * 
     */
    drawRTF(ctx, fill, posX, posY, onlyUpdate) {
      fill = (fill.getColor) ? fill.getColor() : fill;
      ctx.fillStyle = ctx.strokeStyle = fill;
      ctx.textBaseline = "alphabetic";

      if (this.textNodes.style.align !== this.align) {
        this.textNodes.propagateStyle("align", this.align);
      }

      this.textNodes.update(posX, posY, this.evaluator.eval(this.decimals), this.fixed, this.align, this.anchor, fill, this.evaluator.eval(this.parent.width));

      if (!onlyUpdate) {
        this.textNodes.draw(ctx);
      }
    }

    /**
     * 
     */
    parseSimpleText(text) {
      text = text.replace("&#x2013", "–").replace(/\&squot;/g, "'");

      txtEle = [];
      txt = "'";
      pos = lastPos = 0;
      ignoreSquareBracket = -1;

      textLength = text.length;

      while (pos < textLength) {
        charAt = text[pos];
        charAtAnt = text[pos-1];

        // open square bracket scaped OR close square bracket scaped
        if ( (charAtAnt == "\\") && ((charAt == "[") || (charAt == "]")) ) {
          txtEle.push(text.slice(lastPos, pos-1) + charAt);
          lastPos = pos+1;
        }

        // if find an open square bracket
        else if (charAt == "[") {
          if (ignoreSquareBracket == -1) {
            txtEle.push( text.slice(lastPos, pos) );
            lastPos = pos;
          }
          ignoreSquareBracket++;
        }

        // if find a close square bracket add the string
        else if (charAt == "]") {
          if (ignoreSquareBracket == 0) {
            txtEle.push( this.evaluator.parser.parse(text.slice(lastPos, pos+1)) );
            lastPos = pos+1;
            ignoreSquareBracket--;
          }
          else {
            if (ignoreSquareBracket >= 0) {
              ignoreSquareBracket--;
            }
            txt += charAt;
          }
        }

        else {
          txt += charAt;
        }

        pos++;
      }

      txtEle.push(text.slice(lastPos, pos));

      return txtEle;
    }

    /**
     * 
     */
    textToString(text, decimals=0, fixed) {
      txt = "";

      for (let i=0, l=text.length; i<l; i++) {
        // the element is directly a string
        if (typeof(text[i]) == "string") {
          txt += text[i];
        }
        // the element is a text node that needs evaluation
        else {
          evalString = this.evaluator.eval(text[i])[0][0];

          if (evalString !== "") {
            // the evaluation is a string
            if (typeof(evalString) == "string") {
              txt += evalString;
            }
            // the evaluation is a number
            else {
              // Infinity, -Infinity, NaN
              if ( (Math.abs(evalString) == Infinity) || isNaN(evalString) ) {
                txt += ""+evalString;
              }
              // decimal numbers
              else {
                evalString = (parseFloat(evalString)).toFixed(decimals);

                if (!fixed) {
                  evalString =  String(Number(evalString));
                }
                txt += (""+evalString).replace(".", this.decimal_symbol);
              }
            }
          }
        }
      }

      return txt;
    }
  }

  descartesJS.TextObject = TextObject;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  class DescarTeXTokenizer {

    /**
     * Get a rtf parse tree from an input
     * @param {String} input the rtf text to tokenize
     */
    static tokenize(input) {
      input = input.replace(/\\n/g, "\\newline ").replace(/\\u0027/g, "'");
// console.log(input)
      let tokens = [];
      let lastToken = null;
      let currentChar;
      let nextChar = input[0];
      let isCommand = false;
      let inMath = false;
      let brackets_open = 0;

      // replace the operators _ and ^, for the commands \sub{} and \sup{} respectively
      let newInput = "";

      for (let i=0, l=input.length; i<l; i++) {
        currentChar = input[i];
        nextChar = input[i+1];

        if ((currentChar == "\\") && (nextChar == "$")) {
          inMath = true;
        }

        if (currentChar == "{") {
          brackets_open++;
        }
        else if (currentChar == "}") {
          brackets_open--;
          if (inMath && (brackets_open == 0)) {
            inMath = false;
          }
        }

        if ((inMath) && ((currentChar == "_") || (currentChar == "^"))) {
          newInput += (currentChar == "_") ? "\\sub" : "\\sup";
          if (nextChar != "{") {
            newInput += "{" + nextChar + "}";
            i++;
          }
        }
        else {
          newInput += currentChar;
        }
      }

      input = newInput;
      nextChar = input[0];

      for (let pos=0, l=input.length; pos<l; pos++) {
        currentChar = nextChar;
        nextChar = input[pos+1];

        ////////////////////////////////////////////////////////////////////////////////////////////////////////////////
        if (isCommand) {
          if ((["{", "[", "\\", " "]).includes(currentChar)) {
            isCommand = false;

            if (currentChar == " ") {
              lastToken = { type: "ignore" };
              tokens.push(lastToken);
            }
          }
          else {
            lastToken.value += currentChar;
          }
        }

        ////////////////////////////////////////////////////////////////////////////////////////////////////////////////
        if (!isCommand) {
          if (currentChar == "\\") {
            isCommand = true;
            lastToken = { type: "command", value: "" };
            tokens.push(lastToken);
          }

          // open or close {} or []
          else if (("{}[]").includes(currentChar)) {
            lastToken = { type: (((currentChar == "{") || (currentChar == "[")) ? "open" : "close"), value: currentChar };
            tokens.push(lastToken);
          }

          else {
            if ((lastToken) && (lastToken.type == "text")) {
              lastToken.value += currentChar;
            }
            else if ((lastToken) && (lastToken.type == "ignore")) {
              tokens.pop();
              lastToken = tokens[tokens.length-1];
            }
            else {
              lastToken = { type: "text", value: currentChar };
              tokens.push(lastToken);
            }
          }
        }

      }
// console.log(tokens)
      return tokens;
    }
  }

  descartesJS.DescarTeXTokenizer = DescarTeXTokenizer;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  const brackets_commands = {
    "curlyBracketOpen"   : "{",
    "curlyBracketClose"  : "}",
    "squareBracketOpen"  : "[",
    "squareBracketClose" : "]",
    "bracketOpen"        : "(",
    "bracketClose"       : ")",
    "bar"                : "|"
  };

  const similar_commands = {
    "b" : "bold",
    "i" : "italic",
    "o" : "overline",
    "u" : "underline",
    "c" : "center",
    "l" : "left",
    "r" : "right",
    "j" : "justify",
    "ts" : "text_size",
    "color" : "color",
    "sum" : "sum",
    "prod": "prod",
    "int" : "integral",
    "lim" : "limit",
    "sqrt": "radical",
    "sub" : "subIndex",
    "sup" : "superIndex",
    "frac" : "numerator",
    "plain" : "plain"
  };

  const align_commands = [ "center", "left", "right", "justify" ];
  const style_commands = [ "bold", "italic", "overline", "underline" ];
  const font_commands =  [ "sansserif", "serif", "monospace" ];
  const block_math_commands = [ "sum", "integral", "limit", "prod" ];
  const more_style_commands = style_commands.concat(font_commands).concat([ "plain", "color_text", "color", "text_size_text", "text_size" ]);

  class DescarTeXParser {

    /**
     * Get a rtf parse tree from an input
     * @param {String} input the rtf text to tokenize
     */
    static parse(input, evaluator, style) {
      let tokens = descartesJS.DescarTeXTokenizer.tokenize(input);

      let textNodes = new descartesJS.TextNode("", "textBlock", style, null);
      let lastNode  = new descartesJS.TextNode("", "textLineBlock", style.clone(), null);
      textNodes.addChild(lastNode);

      let commandStack = [];
      let lastCommand = undefined;
      let lastStyle = style;
      let styleStack = [style];
      let newStyle;
      let textParts;
      let newColor;
      let newSize;
      let hSize;
      let tmpNode;
      let tmpValue;
      let mathMode = false;
// console.log(tokens);
      for (let i=0, l=tokens.length; i<l; i++) {
// console.log(tokens[i], `, lastCommand:${lastCommand}, tokens.type:${tokens[i].type}, mathMode:${mathMode}`);
// console.log(commandStack);

        if (tokens[i].type == "text") {
          if (lastCommand == "color_parameter") {
            newColor = new descartesJS.Color(tokens[i].value, evaluator);
          }

          else if (lastCommand == "text_size_parameter") {
            newSize = parseFloat(tokens[i].value);
          }

          else if (lastCommand == "hspace_size") {
            hSize = parseFloat(tokens[i].value);
          }

          else if (lastNode.nodeType == "textLineBlock") {
            textParts = tokens[i].value.split(" ");

            for (let ti=0, tl=textParts.length; ti<tl; ti++) {
              if (textParts[ti] != "") {
                lastNode.addChild( new descartesJS.TextNode(textParts[ti], "text", lastStyle.clone(), null) );
              }
              if (ti+1 < tl) {
                lastNode.addChild( new descartesJS.TextNode(" ", "space", lastStyle.clone(), null) );
              }
            }
          }

          else if (lastCommand == "plaintext_content") {
            const plain_node_style = lastStyle.clone();
            plain_node_style.italic = false;
            const plain_node = new descartesJS.TextNode(tokens[i].value, "text", plain_node_style, null);
            plain_node.isPlain = true;
            lastNode.addChild(plain_node); 
          }

          else {
            lastNode.addChild( new descartesJS.TextNode(tokens[i].value, "text", lastStyle.clone(), null) );
          }
        }

        ////////////////////////////////////////////////////////////////////////////////////////////////////////////
        else if (tokens[i].type == "command") {
          // curlyBracketOpen: "{", curlyBracketClose : "}", squareBracketOpen: "[", squareBracketClose: "]"
          if (brackets_commands[tokens[i].value]) {
            lastNode.addChild( new descartesJS.TextNode(brackets_commands[tokens[i].value], "text", lastStyle.clone(), null) );
          }

          else if (tokens[i].value == "newline") {
            if (lastNode.children.length == 0) {
              lastNode.addChild( new descartesJS.TextNode("", "text", lastStyle.clone(), null) );
            }
            lastNode = new descartesJS.TextNode("", "textLineBlock", style.clone(), null);
            textNodes.addChild(lastNode);
          }

          else if (tokens[i].value == "text") {
            lastCommand = "plaintext";
          }

          // \bslash for \
          else if (tokens[i].value == "bslash") {
            lastNode.addChild( new descartesJS.TextNode("\\", "text", lastStyle.clone(), null) );
          }

          else if (tokens[i].value == "hspace") {
            lastCommand = "hspace";
          }

          // BIG, Big, big
          else if ((tokens[i].value.toLowerCase().startsWith("big")) && (brackets_commands[tokens[i].value.slice(3)])) {
            lastNode.addChild( 
              new descartesJS.TextNode(
                brackets_commands[tokens[i].value.slice(3)],
                tokens[i].value.slice(0, 3), 
                lastStyle.clone(),
                null
              )
            );
          }

          // b:"bold", i:"italic", o:"overline", u:"underline", c:"center", l:"left", r:"right", j:"justify", ts:"text_size", color:"color", sum:"sum", prod:"prod", int:"integral", lim:"limit", sqrt:"radical", subIndex:"subIndex", superIndex:"superIndex", frac:"numerator", plain:"plain"
          else if (similar_commands[tokens[i].value]) {
            lastCommand = similar_commands[tokens[i].value];
            commandStack.push(lastCommand);
          }

          // "sansserif", "serif", "monospace"
          else if (font_commands.includes(tokens[i].value.toLowerCase())) {
            lastCommand = tokens[i].value.toLowerCase();
            commandStack.push(lastCommand);
          }

          else if (tokens[i].value == "$") {
            lastCommand = "formula";
            commandStack.push(lastCommand);
            mathMode = true;
          }
        }

        ////////////////////////////////////////////////////////////////////////////////////////////////////////////
        else if ( (tokens[i].type == "open") && (tokens[i].value == "{") && (lastCommand) ) {
          // "bold", "italic", "overline", "underline"
          if ( style_commands.includes(lastCommand) ) {
            newStyle = lastStyle.clone();
            newStyle[lastCommand] = true;
            styleStack.push( newStyle );
            lastStyle = newStyle;
          }

          else if (lastCommand == "hspace") {
            lastCommand = "hspace_size";
            newStyle = lastStyle.clone();
            styleStack.push( newStyle );
            lastStyle = newStyle;
          }

          else if (lastCommand == "plaintext") {
            lastCommand = "plaintext_content";
            newStyle = lastStyle.clone();
            styleStack.push( newStyle );
            lastStyle = newStyle;
          }


          else if (lastCommand == "plain") {
            newStyle = lastStyle.clone();
            newStyle.bold = newStyle.italic = newStyle.overline = newStyle.underline = false;
            styleStack.push( newStyle );
            lastStyle = newStyle;
          }

          // "sansserif", "serif", "monospace"
          else if (font_commands.includes(lastCommand)) {
            newStyle = lastStyle.clone();
            newStyle.family = lastCommand;
            styleStack.push( newStyle );
            lastStyle = newStyle;
          }

          else if (lastCommand == "text_size") {
            lastCommand = "text_size_parameter";
          }

          else if (lastCommand == "text_size_text") {
            newStyle = lastStyle.clone();
            newStyle.size = newSize;
            styleStack.push( newStyle );
            lastStyle = newStyle;
          }

          else if (lastCommand == "color") {
            lastCommand = "color_parameter";
          }

          else if (lastCommand == "color_text") {
            newStyle = lastStyle.clone();
            newStyle.color = newColor;
            styleStack.push( newStyle );
            lastStyle = newStyle;
          }

          // "center", "left", "right", "justify"
          else if (align_commands.includes(lastCommand)) {
            newStyle = lastStyle.clone();
            newStyle.align = lastCommand;
            styleStack.push( newStyle );
            lastStyle = newStyle;

            lastNode = new descartesJS.TextNode("", "textLineBlock", lastStyle.clone(), null);
            textNodes.addChild(lastNode);
          }

          else if (lastCommand == "formula") {
            newStyle = lastStyle.clone();
            styleStack.push( newStyle );
            lastStyle = newStyle;

            tmpNode = new descartesJS.TextNode("", lastCommand, lastStyle.clone(), null);
            lastNode.addChild(tmpNode);
            lastNode = tmpNode;
          }

          else if ( (lastCommand == "subIndex") || (lastCommand == "superIndex") ) {
            if (mathMode) {
              newStyle = lastStyle.clone();
              styleStack.push( newStyle );
              lastStyle = newStyle;

              tmpNode = new descartesJS.TextNode("", lastCommand, lastStyle.clone(), null);
              lastNode.addChild(tmpNode);
              lastNode = tmpNode;
            }
            else {
              lastNode.addChild( new descartesJS.TextNode(((lastCommand == "subIndex") ? "_" : "^" ), "text", lastStyle.clone(), null) );
            }
          }

          else if (mathMode) {
            if (lastCommand == "radical") {
              tmpNode = new descartesJS.TextNode("", lastCommand, lastStyle.clone(), null);
              lastNode.addChild(tmpNode);
              lastNode = tmpNode;

              newStyle = lastStyle.clone();
              styleStack.push( newStyle );
              lastStyle = newStyle;

              lastCommand = "index";
              tmpNode = new descartesJS.TextNode("", lastCommand, lastStyle.clone(), null);
              lastNode.addChild(tmpNode);
              lastNode = tmpNode;
            }

            else if (lastCommand == "index") {
              styleStack.pop();
              lastStyle = styleStack[styleStack.length -1];

              lastCommand = "radicand";
              tmpNode = new descartesJS.TextNode("", lastCommand, lastStyle.clone(), null);
              lastNode.addChild(tmpNode);
              lastNode = tmpNode;
            }

            // "sum", "integral", "limit", "prod"
            else if (block_math_commands.includes(lastCommand)) {
              tmpNode = new descartesJS.TextNode("", lastCommand, lastStyle.clone(), null);
              lastNode.addChild(tmpNode);
              lastNode = tmpNode;

              newStyle = lastStyle.clone();
              styleStack.push( newStyle );
              lastStyle = newStyle;

              lastCommand = "from";

              tmpNode = new descartesJS.TextNode("", lastCommand, lastStyle.clone(), null);
              lastNode.addChild(tmpNode);
              lastNode = tmpNode;

              commandStack[commandStack.length-1] = lastCommand;
            }

            else if (lastCommand == "from") {
              lastCommand = "to";

              tmpNode = new descartesJS.TextNode("", lastCommand, lastStyle.clone(), null);
              lastNode.addChild(tmpNode);
              lastNode = tmpNode;

              commandStack[commandStack.length-1] = lastCommand;
            }

            else if (lastCommand == "to") {
              styleStack.pop();
              lastStyle = styleStack[styleStack.length -1];

              lastCommand = "what";

              tmpNode = new descartesJS.TextNode("", lastCommand, lastStyle.clone(), null);
              lastNode.addChild(tmpNode);
              lastNode = tmpNode;

              commandStack[commandStack.length-1] = lastCommand;
            }

            else if (lastCommand == "numerator") {
              tmpNode = new descartesJS.TextNode("", "fraction", lastStyle.clone(), null);
              lastNode.addChild(tmpNode);
              lastNode = tmpNode;

              newStyle = lastStyle.clone();
              styleStack.push( newStyle );
              lastStyle = newStyle;

              tmpNode = new descartesJS.TextNode("", lastCommand, lastStyle.clone(), null);
              lastNode.addChild(tmpNode);
              lastNode = tmpNode;
            }

            else if (lastCommand == "denominator") {
              tmpNode = new descartesJS.TextNode("", lastCommand, lastStyle.clone(), null);
              lastNode.addChild(tmpNode);
              lastNode = tmpNode;
            }

          }
        }
        
        ////////////////////////////////////////////////////////////////////////////////////////////////////////////
        else if ( (tokens[i].type == "close") && (tokens[i].value == "}") && (lastCommand) ) {
          // "bold", "italic", "overline", "underline", "sansserif", "serif", "monospace", "plain", "color_text", "color", "text_size_text", "text_size"
          if ( more_style_commands.includes(lastCommand) ) {
            styleStack.pop();
            lastStyle = styleStack[styleStack.length -1];
            commandStack.pop();
            lastCommand = commandStack[commandStack.length -1];
          }

          else if (lastCommand == "hspace_size") {
            styleStack.pop();
            lastNode.addChild( new descartesJS.TextNode(hSize, "space", lastStyle.clone(), null) );
            lastCommand = commandStack[commandStack.length -1];
          }

          else if (lastCommand == "plaintext_content") {
            styleStack.pop();
            lastCommand = commandStack[commandStack.length -1];
          }

          else if (lastCommand == "color_parameter") {
            lastCommand = "color_text";
          }

          else if (lastCommand == "text_size_parameter") {
            lastCommand = "text_size_text";
          }

          // "center", "left", "right", "justify"
          else if (align_commands.includes(lastCommand)) {
            styleStack.pop();
            lastStyle = styleStack[styleStack.length -1];
            commandStack.pop();
            lastCommand = commandStack[commandStack.length -1];

            if ( (tokens[i+1]) && (tokens[i+1].type == "command") && (tokens[i+1].value == "newline") ) {
              lastNode = textNodes;
            }
            else {
              lastNode = new descartesJS.TextNode("", "textLineBlock", lastStyle.clone(), null);
              textNodes.addChild(lastNode);
            }
          }

          else if (lastNode.nodeType == "formula") {
            mathMode = false;
            styleStack.pop();
            lastStyle = styleStack[styleStack.length -1];
            commandStack.pop();
            lastCommand = commandStack[commandStack.length -1];
            lastNode = lastNode.parent;
          }

          else if ( ((lastNode.nodeType == "subIndex") || (lastNode.nodeType == "superIndex")) && (mathMode)) {
            styleStack.pop();
            lastStyle = styleStack[styleStack.length -1];
            commandStack.pop();
            lastCommand = commandStack[commandStack.length -1];
            lastNode = lastNode.parent;
          }

          else if ((lastNode.nodeType == "from") || (lastNode.nodeType == "to") || (lastNode.nodeType == "index")) {
            lastNode = lastNode.parent;
          }

          else if ((lastNode.nodeType == "what") || (lastNode.nodeType == "radicand")) {
            commandStack.pop();
            lastCommand = commandStack[commandStack.length -1];
            lastNode = lastNode.parent.parent;
          }

          else if (lastNode.nodeType == "numerator") {
            lastCommand = "denominator";
            lastNode = lastNode.parent;
          }

          else if (lastNode.nodeType == "denominator") {
            styleStack.pop();
            lastStyle = styleStack[styleStack.length -1];
            commandStack.pop();
            lastCommand = commandStack[commandStack.length -1];
            lastNode = lastNode.parent.parent;
          }
        }
      }
      
      let currentNode;
      let nextNode;
      let joinNode = null;
      let toDelete = [];

      // join text nodes into a word if two text nodes are together
      for (let line of textNodes.children) {
        for (let i=0, l=line.children.length; i<l-1; i++) {
          currentNode = line.children[i];
          nextNode = line.children[i+1];

          if ((currentNode.nodeType == "text") && (nextNode.nodeType == "text") && (currentNode.style.equals(nextNode.style))) {
            if (joinNode === null) {
              joinNode = currentNode;
              tmpNode = currentNode.clone();
              joinNode.changeNodeType("word");
              joinNode.value = "___" + tmpNode.value;
              joinNode.addChild(tmpNode);
            }
            tmpNode = nextNode.clone();
            joinNode.addChild(tmpNode);
            toDelete.push(nextNode);
            joinNode.value += tmpNode.value;
          }
          else {
            joinNode = null;
          }
        }
      }

      for (let node of toDelete) {
        node.parent.removeChild(node);
      };

      textNodes.normalize();
      textNodes.adjustFontSize();
// console.dir(textNodes);
      return textNodes;
    }
  }

  descartesJS.DescarTeXParser = DescarTeXParser;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let family;

  class TextStyle {
    /**
     * Font style for rtf text
     * @param {Number} size the size of the font
     * @param {String} family the font family name
     * @param {String} italic the flag if the text is italic
     * @param {String} bold the flag if the text is bold
     * @param {Boolean} underline the flag if the text is underlined
     * @param {Boolean} overline the flag if the text is overlined
     * @param {String} color the color of the text
     * @param {String} align the alignment of the text
     */
    constructor(style) {
      // default values
      this.size = 20;
      this.family = "Arial";
      this.italic = this.bold = this.underline = this.overline = false;
      this.color = this.border = null;
      this.align = "left";
      
      // if the style is null or undefined then use an empty object
      style = style || {};

      this.set(style);
    }

    /**
     * Clone a font style
     * @return {TextStyle} return a clone font style
     */
    clone() {
      return new TextStyle(Object.assign({}, this));
    }

    /**
     * 
     */
    set(style) {
      // assign the values to replace the defaults values of the object
      Object.assign(this, style);
      this.math_str = this.str = null;
    }

    /**
     * 
     */
    equals(otherStyle) {
      let eq = true;
      for (let property in this) {
        if (this.hasOwnProperty(property)) {
          eq = eq && (this[property] == otherStyle[property]);
        }
      }
      return eq;
    }

    /**
     * Convert the font style to a string representation
     * @return {String} return the string representation of the style
     */
    toString(math) {
      if (math) {
        if (!this.math_str) {
          this.math_str = this.toStringAux(math);
        }
        return this.math_str;
      }

      if (!this.str) {
        this.str = this.toStringAux(math);
      }
      return this.str;
    }

    /**
     * 
     */
    toStringAux(math) {
      // courier or monospaced, default value
      family = descartesJS.monospace_font;

      // arial or sansserif
      if ((/arial|sansserif/i).test(this.family)) {
        family = descartesJS.sansserif_font;
      }
      // times or serif
      else if ((/times|serif/i).test(this.family)) {
        family = (math) ? descartesJS.math_font : descartesJS.serif_font;
      }

      return (this.bold ? "bold " : "") + (this.italic ? "italic " : "") + this.size + "px " + family;
    }
  }

  descartesJS.TextStyle = TextStyle;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let inside_formula = false;

  let externalColor = "#000000";
  let externalDecimals = 2;
  let externalFixed = false;

  let factorMarginH = 0.075;
  let factorMarginV = 0.05;
  let factorPaddingH = 0.075;
  let factorPaddingV = 0.05;
  let children_style;

  const REGEX_EMPTY_NODES = ["textLineBlock", "formula", "numerator", "denominator", "superIndex", "subIndex", "index", "radicand", "from", "to", "what", "element"];
  const REGEX_NO_SIBLINGS = ["formula", "fraction", "superIndex", "subIndex", "radical", "sum", "integral", "prod", "limit", "matrix", "defparts", "dynamicText", "componentNumCtrl", "componentSpace"];

  const DRAW_STRATEGIES = {
    "textBlock": "drawTextBlock",
    "textLineBlock": "drawTextLineBlock",
    "formula": "drawFormula",
    "dynamicText": "drawDynamicText",
    "fraction": "drawFraction",
    "numerator": "drawGenericBlock",
    "denominator": "drawGenericBlock",
    "superIndex": "drawGenericBlock",
    "subIndex": "drawGenericBlock",
    "radical": "drawRadical",
    "limit": "drawLimit",
    "integral": "drawIntegral",
    "prod": "drawProd",
    "sum": "drawSum",
    "matrix": "drawMatrix",
    "defparts": "drawDefparts",
    "text": "drawText",
    "newLine": "drawText",
    "mathSymbol": "drawText",
    "space": "drawSpace",
    "word": "drawWord",
    "hyperlink": "drawHyperlink",
    "index": "drawGenericBlock",
    "radicand": "drawGenericBlock",
    "from": "drawGenericBlock",
    "to": "drawGenericBlock",
    "what": "drawGenericBlock",
    "element": "drawGenericBlock",
    "componentNumCtrl": "drawComponentNumCtrl",
    "componentSpace": "drawComponentSpace",
    "big": "drawBig",
    "Big": "drawBig",
    "BIG": "drawBig",
  };

  class TextNode {
    /**
     *
     */
    constructor(value, nodeType, style, evaluator) {
      this.type = "rtfNode";
      this.evaluator = evaluator;

      this.parent = null;
      this.children = [];
      this.metrics = { ascent:0, descent:0, h:0, w:0, x:0, y:0, offsetX:0, offsetY:0, marginX:0, marginY:0, paddingX:0, paddingY:0 };

      this.value = value;
      this.style = style;
      this.changeNodeType(nodeType);

      // only useful in the editor
      // this.drawBorder = (descartesJS.in_editor) ? this.drawBorderSpecial : (() => {});
      // used in debug
      // this.drawBorder = this.drawBorderSpecial;
    }

    /**
     * 
     */
    changeNodeType(nodeType) {
      this.nodeType = nodeType;

      // drawText as a fallback
      this.draw = this[DRAW_STRATEGIES[nodeType] || "drawText"];

      if (this.nodeType === "dynamicText") {
        this.decimal_symbol = this.evaluator.parent.decimal_symbol;
      }
    }

    /**
     *
     */
    clone() {
      let cloneNode = new TextNode(this.value, this.nodeType, this.style.clone());

      for (let child of this.children) {
        cloneNode.addChild(child.clone());
      }
      
      return cloneNode;
    }

    /**
     *
     */
    toStr() {
      let str = this.value;
      for (let child of this.children) {
        str += " " + child.toStr();
      }
      return str;
    }

    /**
     * 
     */
    stringify() {
      let str = `{"NT":"${this.nodeType}", "V":"${this.value || ""}", "C":[`;

      for (let i=0, l=this.children.length; i<l; i++) {
        str += this.children[i].stringify() + ((i==l-1)?"":",");
      }

      return str + `], "S":${JSON.stringify(this.style)}}`;
    }

    /**
     * Add a child to the tree of nodes
     * @param {TextNode} child the child to add
     */
    addChild(node, removeFromParent) {
      if ((removeFromParent) && (node.parent !== null)) {
        node.parent.removeChild(node);
      }
      // add reference to the parent
      node.parent = this;
      this.children.push(node);
    }

    /**
     * 
     */
    removeChild(node) {
      let indexOf = this.children.indexOf(node);
      if (indexOf != -1) {
        node.parent = null;
        this.children.splice(indexOf, 1);
      }
    }

    /**
     * 
     */
    getFirstTextNode() {
      let node = this;
      while (node.children.length > 0) {
        node = node.children[0];
      }
      return node;
    }

    /**
     * 
     */
    getLastTextNode() {
      let node = this;
      while (node.children.length > 0) {
        node = node.children[node.children.length-1];
      }
      return node;
    }

    /**
     * 
     */
    nextSibling() {
      if (!this.parent) {
        return null;
      }
      const index = this.parent.children.indexOf(this);
      return ((index !== -1) && (index < this.parent.children.length-1)) ? this.parent.children[index+1] : null;
    }

    /**
     * 
     */
    prevSibling() {
      if (!this.parent) {
        return null;
      }
      const index = this.parent.children.indexOf(this);
      return (index > 0) ? this.parent.children[index-1] : null;
    }

    /**
     * 
     */
    queryAll(queryNodeType) {
      let elements = [];

      for (let child of this.children) {
        elements.push( ...child.queryAll(queryNodeType) );
      }

      if (queryNodeType.includes(this.nodeType)) {
        elements.push(this);
      }

      return elements;
    }

    /**
     * 
     */
    insertBefore(referenceNode, newNode) {
      let indexOf = this.children.indexOf(referenceNode);

      if (indexOf != -1) {
        newNode.parent = this;
        this.children.splice(indexOf, 0, newNode);
      }
    }

    /**
     * 
     */
    insertAfter(referenceNode, newNode) {
      let indexOf = this.children.indexOf(referenceNode);

      if (indexOf != -1) {
        newNode.parent = this;
        this.children.splice(indexOf+1, 0, newNode);
      }
    }

    /**
     * 
     */
    normalize() {
      let emptyNodes = this.queryAll(REGEX_EMPTY_NODES);

      for (let empty_n of emptyNodes) {
        if (empty_n.children.length == 0) {
          empty_n.addChild(new TextNode("", "text", empty_n.style));
        }
      }

      let sibling;
      for (let nodesWithoutSiblings_i of this.queryAll(REGEX_NO_SIBLINGS)) {
        sibling = nodesWithoutSiblings_i.prevSibling();

        if (
          (sibling === null) ||
          (  (sibling !== null) &&
            ((sibling.nodeType != "text") && ( ((nodesWithoutSiblings_i.nodeType != "superIndex") && (nodesWithoutSiblings_i.nodeType != "subIndex")) ))  ) ||
          (  (sibling !== null) &&
            ((sibling.nodeType.toLowerCase() != "big") && ( ((nodesWithoutSiblings_i.nodeType == "superIndex") || (nodesWithoutSiblings_i.nodeType == "subIndex")) ))  )
        ) {
          nodesWithoutSiblings_i.parent.insertBefore(nodesWithoutSiblings_i, new TextNode("", "text", nodesWithoutSiblings_i.parent.style));
        }

        sibling = nodesWithoutSiblings_i.nextSibling();

        if (
          (sibling === null) ||
          (  (sibling !== null) &&
            ((sibling.nodeType != "text") && ( ((nodesWithoutSiblings_i.nodeType != "superIndex") && (nodesWithoutSiblings_i.nodeType != "subIndex")) ))  ) ||
          (  (sibling !== null) &&
            ((sibling.nodeType.toLowerCase() != "big") && ( ((nodesWithoutSiblings_i.nodeType == "superIndex") || (nodesWithoutSiblings_i.nodeType == "subIndex")) ))  )
        ) {
          nodesWithoutSiblings_i.parent.insertAfter(nodesWithoutSiblings_i, new TextNode("", "text", nodesWithoutSiblings_i.parent.style));
        }
      }

      return this;
    }

    /**
     * 
     */
    removeEmptyText() {
      for (let tNode of this.queryAll(["text"])) {
        if ((tNode.value == "") && (tNode.parent)) {
          tNode.parent.removeChild(tNode);
        }
      }
    }

    /**
     * 
     */
    adjustFontSize(insideFormula) {
      let fontSize = this.style.size;

      if (this.nodeType == "formula") {
        insideFormula = true;
      }

      for (let child of this.children) {
        if ((child.nodeType == "text") && (insideFormula)) {
          child.style.size  = fontSize;
          child.styleString = child.style.toString();
        }

        else  if (["index", "to", "from", "numerator", "denominator", "subIndex", "superIndex"].includes(child.nodeType)) {
          if (child.nodeType == "index") {
            child.style.size  = Math.max( parseInt(fontSize - fontSize*0.5), 8 );
          }

          else if ( (child.nodeType == "to") || (child.nodeType == "from") ) {
            child.style.size  = Math.max( parseInt(fontSize - fontSize*0.2), 8 );
          }

          else if ( (child.nodeType == "numerator") || (child.nodeType == "denominator") ) {
            child.style.size  = Math.max( parseInt(fontSize - fontSize*0.1), 8 );
          }      

          else if ( (child.nodeType === "subIndex") || (child.nodeType === "superIndex") ) {
            child.style.size  = Math.max( parseInt(fontSize - fontSize*0.33), 8 );
          }

          child.styleString = child.style.toString();
          child.adjustFontSize(true);
        }

        else {
          if (insideFormula) {
            child.style.size  = fontSize;
            child.styleString = child.style.toString();
          }
          child.adjustFontSize(insideFormula);
        }
      }
    }

    /**
     * 
     */
    propagateStyle(prop, value) {
      this.style[prop] = value;
      this.styleString = this.style.toString();

      for (let child of this.children) {
        child.propagateStyle(prop, value);
      }
    }

    /**
     * 
     */
    update(x, y, decimals, fixed, align, anchor, color, width) {
      externalDecimals = decimals;
      externalFixed = fixed;
      externalColor = color;

      this.metrics.w = this.metrics.h = 0;
      let oldY = y;

      // word wrap, find the new lines of the text
      if (width >= 20) {
        for (let i=0; i<this.children.length; i++) {
          this.children[i].breakLines(width);
        }
      }

      for (let line of this.children) {
        line.updateLine();

        line.metrics.offsetX = x;
        line.metrics.y = y;
        y += parseInt(line.metrics.ascent +0.5);
        line.metrics.offsetY = y;
        y += parseInt(line.metrics.descent +0.5) + parseInt(1.5 + line.style.size*0.05);

        this.metrics.h += line.metrics.h;
        this.metrics.w = Math.max(this.metrics.w, line.metrics.w);
        if (this.style.align == "justify") {
          this.metrics.w = Math.max(this.metrics.w, width)
        }
      };

      y = oldY;
      ////////////////////////////////////////////////////
      // anchor
      anchor = anchor || "";
      // horizontal left
      if (anchor.includes("right")) {
        x -= this.metrics.w;
      }
      // horizontal center
      else if (anchor.includes("_center")) {
        x -= this.metrics.w/2;
      }

      // vertical bottom
      if (anchor.includes("bottom")) {
        y -= this.metrics.h;
      }
      // vertical center
      else if (anchor.includes("center_")) {
        y -= this.metrics.h/2;
      }
      ////////////////////////////////////////////////////


      let lines = this.children;
      let lineValue;

      for (let i=0, l=lines.length; i<l; i++) {
        if (lines[i].style.align == "left") {
          lines[i].metrics.offsetX = x;
        }
        else if (lines[i].style.align == "right") {
          lines[i].metrics.offsetX = x + this.metrics.w - lines[i].metrics.w;
        }
        else if (lines[i].style.align == "center") {
          lines[i].metrics.offsetX = x + (this.metrics.w - lines[i].metrics.w)/2;
        }
        else if ((lines[i].style.align == "justify") && (width >= 20)) {
          lineValue = (i<l-1) ? lines[i+1].value : null;
          lines[i].metrics.offsetX = x;

          if (lineValue == "wrap") {
            lines[i].justifyAux(width);
          }
        }

        lines[i].metrics.y = y;
        y += parseInt(lines[i].metrics.ascent +0.5);
        lines[i].metrics.offsetY = y;
        y += parseInt(lines[i].metrics.descent +0.5) +parseInt(1.5 + lines[i].style.size*0.05);
      }
    }

    /**
     * 
     */
    breakLines(width) {
      let thisLine = this;
      let children_i;
      let lineWidth = 0;
      let finish = false;
      let childrenArray = [];

      // with justified text consider a possible punctuation at the end of the line
      let punctuation_bit = (this.style.align == "justify") ? (this.style.size/5) : 0;

      for (let i=0, l=this.children.length; i<l; i++) {
        children_i = this.children[i];

        if (!finish) {
          if (children_i.nodeType == "text") {
            children_i.metrics.w = descartesJS.getTextWidth(children_i.value, children_i.style.toString());
          }
          else if (children_i.nodeType == "space") {
            if (typeof(children_i.value) == "number") {
              children_i.metrics.w = children_i.value;
            }
            else {
              children_i.metrics.w = descartesJS.getTextWidth(children_i.value, children_i.style.toString());
            }
          }
          else if (children_i.nodeType == "word") {
            children_i.updateLine();
          }
          else if (children_i.nodeType == "formula") {
            children_i.updateFormula();
          }

          lineWidth += children_i.metrics.w;

          if ((lineWidth > (width+punctuation_bit)) && (children_i.nodeType != "space") && (i>0)) {
            finish = true;
            childrenArray.push(children_i);
          }
        }

        else {
          childrenArray.push(children_i);
        }
      }

      if (childrenArray.length > 0) {
        let newLine = new TextNode("wrap", "textLineBlock", this.style.clone(), null);
        this.parent.insertAfter(thisLine, newLine);

        for (let children_i of childrenArray) {
          if (children_i.parent) {
            children_i.parent.removeChild(children_i);
          }
          newLine.addChild(children_i);
        }
      }
    }

    /**
     * 
     */
    updateLine(spaceWidth) {
      let thisLine = this;

      if ((thisLine.nodeType == "textLineBlock") || (thisLine.nodeType == "word")) {
        thisLine.metrics.w = thisLine.metrics.ascent = thisLine.metrics.descent = 0;

        let displaceX = 0;
        let children = thisLine.children;
        let children_i;

        for (let i=0, l=children.length; i<l; i++) {
          children_i = children[i];

          //////////////////////////////////////////////////////////
          if (children_i.nodeType == "text") {
            children_style = children_i.style.toString();
            let value = (children_i.value !== "") ? children_i.value : ((descartesJS.in_editor) ? "\u200A" : "");

            children_i.metrics = getFontMetrics(children_style);
            children_i.metrics.w = descartesJS.getTextWidth(value, children_style);
            children_i.metrics.offsetX = displaceX;

            Object.defineProperties(children_i.metrics, {
              "x" : { get : function() {
                return thisLine.metrics.offsetX + this.offsetX;
              } },
              "y" : { get : function() { 
                return thisLine.metrics.offsetY + this.offsetY; 
              } }
            });
          }

          //////////////////////////////////////////////////////////
          if (children_i.nodeType == "space") {
            children_style = children_i.style.toString();

            children_i.metrics = getFontMetrics(children_style);

            if (i == l-1) {
              children_i.metrics.w = 0;
            }
            else if (typeof(children_i.value) == "number") {
              children_i.metrics.w = children_i.value
            }
            else if (spaceWidth) {
              children_i.metrics.w = spaceWidth;
            }
            else {
              children_i.metrics.w = descartesJS.getTextWidth(" ", children_style);
            }
    
            children_i.metrics.offsetX = displaceX;
            
            Object.defineProperties(children_i.metrics, {
              "x" : { get : function() { 
                return thisLine.metrics.offsetX + this.offsetX; 
              } },
              "y" : { get : function() { 
                return thisLine.metrics.offsetY + this.offsetY; 
              } }
            });
          }

          //////////////////////////////////////////////////////////
          else if (children_i.nodeType == "word") {
            children_i.updateLine();
    
            children_i.metrics.offsetX_aux = displaceX;
    
            Object.defineProperties(children_i.metrics, {
              "offsetX" : { get : function() { 
                return thisLine.metrics.offsetX + this.offsetX_aux; 
              } },
              "offsetY" : { get : function() { 
                return thisLine.metrics.offsetY; 
              } },
            });
          }

          //////////////////////////////////////////////////////////
          if (children_i.nodeType == "hyperlink") {
            children_style = children_i.styleString;
            let value = (children_i.value !== "") ? children_i.value : ((descartesJS.in_editor) ? "\u200A" : "");
            children_i.metrics = getFontMetrics(children_style);
            children_i.metrics.w = descartesJS.getTextWidth(value, children_style);

            children_i.metrics.offsetX = displaceX;

            Object.defineProperties(children_i.metrics, {
              "x" : { get : function() { 
                return thisLine.metrics.offsetX + this.offsetX;
              } },
              "y" : { get : function() { 
                return thisLine.metrics.offsetY; 
              } }
            });

            ////
            if (!children_i.clickCatcher) {
              children_i.clickCatcher = descartesJS.newHTML("div", {
                style : `position:absolute;width:${children_i.metrics.w}px;height:${children_i.metrics.h}px;cursor:pointer;`
              });
              children_i.clickCatcher.rtfNode = children_i;
              children_i.clickCatcher.action = new descartesJS.OpenURL(thisLine.evaluator.parent, children_i.URL);
          
              children_i.clickCatcher.addEventListener("click", function() {
                thisLine.rtfNode.click = true;
                thisLine.action.execute();
                thisLine.rtfNode.draw(thisLine.rtfNode.ctx);
              });
            }
            ////
          }

          //////////////////////////////////////////////////////////
          if (children_i.nodeType == "componentNumCtrl") {
            children_i.componentNumCtrl = thisLine.evaluator.parent.getControlByCId(children_i.value);

            children_i.metrics = getFontMetrics(children_i.styleString);
            children_i.metrics.w = children_i.componentNumCtrl.w;
            children_i.metrics.h = children_i.componentNumCtrl.h;

            children_i.metrics.offsetX = displaceX;

            Object.defineProperties(children_i.metrics, {
              "x" : { get : function() { 
                return thisLine.metrics.offsetX + this.offsetX;
              } },
              "y" : { get : function() { 
                return thisLine.metrics.offsetY; 
              } }
            });
          }

          //////////////////////////////////////////////////////////
          if (children_i.nodeType == "componentSpace") {
            children_i.componentSpace = thisLine.evaluator.parent.getSpaceByCId(children_i.value);

            children_i.metrics = getFontMetrics(children_i.styleString);
            children_i.metrics.w = children_i.componentSpace.w;
            children_i.metrics.h = children_i.componentSpace.h;

            children_i.metrics.offsetX = displaceX;

            Object.defineProperties(children_i.metrics, {
              "x" : { get : function() { 
                return thisLine.metrics.offsetX + this.offsetX;
              } },
              "y" : { get : function() { 
                return thisLine.metrics.offsetY; 
              } }
            });
          }

          //////////////////////////////////////////////////////////
          else if (children_i.nodeType == "formula") {
            children_i.updateFormula();

            children_i.metrics.marginX = children_i.metrics.marginY = children_i.metrics.paddingX = children_i.metrics.paddingY = 0;

            children_i.metrics.offsetX_aux = displaceX;

            Object.defineProperties(children_i.metrics, {
              "x" : { get : function() { 
                return this.offsetX; 
              } },
              "y" : { get : function() { 
                return this.offsetY; 
              } },

              "offsetX" : { get : function() { 
                return thisLine.metrics.offsetX +this.marginX +this.offsetX_aux; 
              } },
              "offsetY" : { get : function() { 
                return thisLine.metrics.offsetY; 
              } }
            });

            children_i.metrics.w += 2*children_i.metrics.paddingX;
            children_i.metrics.ascent  += children_i.metrics.paddingY;
            children_i.metrics.descent += children_i.metrics.paddingY;
            children_i.metrics.h += 2*children_i.metrics.paddingY;

            displaceX += 2*children_i.metrics.marginX;
          }

          // line metrics
          thisLine.metrics.w += children_i.metrics.w +2*children_i.metrics.marginX;
          thisLine.metrics.ascent  = Math.max(thisLine.metrics.ascent, children_i.metrics.ascent);
          thisLine.metrics.descent = Math.max(thisLine.metrics.descent, children_i.metrics.descent);
          displaceX += children_i.metrics.w;
        }

        thisLine.metrics.h = thisLine.metrics.ascent + thisLine.metrics.descent;
      }
    }

    /**
     * 
     */
    updateFormula() {
      let thisFormula = this;

      thisFormula.metrics = { ascent:0, descent:0, h:0, w:0, x:0, y:0, offsetX:0, offsetY:0, marginX:0, marginY:0, paddingX:0, paddingY:0 };

      let children = thisFormula.children;
      let children_i;
      let displaceX = 0;

      let prevChild = {
        metrics : { ascent:0, descent:0, h:0, w:0, x:0, y:0, offsetX:0, offsetY:0, marginX:0, marginY:0, paddingX:0, paddingY:0 }
      };

      for (let i=0, l=children.length; i<l; i++) {
        children_i = children[i];

        //////////////////////////////////////////////////////////
        if (children_i.nodeType == "text") {
          children_style = children_i.style.toString(true);
          let value = (children_i.value !== "") ? children_i.value : ((descartesJS.in_editor) ? "\u200A" : "");
          children_i.metrics = getFontMetrics(children_style);
          children_i.metrics.w = descartesJS.getTextWidth(value, children_style);

          children_i.metrics.offsetX = displaceX;

          Object.defineProperties(children_i.metrics, {
            "x" : { get : function() { 
              return thisFormula.metrics.offsetX +thisFormula.metrics.paddingX +this.offsetX; 
            } },
            "y" : { get : function() { 
              return thisFormula.metrics.offsetY; 
            } }
          });

          displaceX += thisFormula.metrics.marginX;
        }

        //////////////////////////////////////////////////////////
        if (children_i.nodeType.toLowerCase() == "big") {
          children_style = children_i.style.toString(true);
          children_i.metrics = getFontMetrics(children_style);

          if (children_i.nodeType == "big") {
            children_i.scaleY = 1.5;
            children_i.metrics.adjust = 14;
          }
          else if (children_i.nodeType == "Big") {
            children_i.scaleY = 2;
            children_i.metrics.adjust = 10.5;
          }
          else if (children_i.nodeType == "BIG") {
            children_i.scaleY = 2.5;
            children_i.metrics.adjust = 8.5;
          }

          children_i.scaleX = 1+children_i.scaleY/6;

          // special case |
          if (children_i.value == "|") {
            children_i.scaleX = 1;

            if (children_i.nodeType == "big") {
              children_i.metrics.adjust = 10;
            }
            else if (children_i.nodeType == "Big") {
              children_i.metrics.adjust = 8;
            }
            else if (children_i.nodeType == "BIG") {
              children_i.metrics.adjust = 6;
            }
          }

          children_i.metrics.h *= children_i.scaleY;
          children_i.metrics.ascent = (0.60)*children_i.metrics.h;
          children_i.metrics.descent = (0.40)*children_i.metrics.h;

          children_i.metrics.w = descartesJS.getTextWidth(children_i.value, children_style) * children_i.scaleX;

          children_i.metrics.offsetX = displaceX;

          Object.defineProperties(children_i.metrics, {
            "x" : { get : function() { 
              return thisFormula.metrics.offsetX +thisFormula.metrics.paddingX +this.offsetX; 
            } },
            "y" : { get : function() { 
              return thisFormula.metrics.offsetY;
            } },
          });

          displaceX += thisFormula.metrics.marginX;
        }

        //////////////////////////////////////////////////////////
        else if (children_i.nodeType == "dynamicText") {
          let decimals = (children_i.decimals === undefined) ? externalDecimals : children_i.evaluator.eval(children_i.decimals);
          let fixed = (children_i.fixed === undefined) ? externalFixed : children_i.fixed;
      
          let textTemp = children_i.evaluator.eval(children_i.value);
          let parseFloat_temp = parseFloat(textTemp);
      
          // if the text is a number
          if ((""+parseFloat_temp) === (""+textTemp)) {
            textTemp = (fixed) ? parseFloat_temp.toFixed(decimals) : String(Number(parseFloat_temp.toFixed(decimals)));
            textTemp = (""+textTemp).replace(".", children_i.decimal_symbol);
          }
          
          children_i.evalValue = textTemp;

          children_style = children_i.style.toString(true);
          children_i.metrics = getFontMetrics(children_style);

          children_i.metrics.marginX = children_i.metrics.paddingX = 0;

          children_i.metrics.w = descartesJS.getTextWidth(textTemp, children_style) + 2*children_i.metrics.paddingX;

          children_i.metrics.offsetX_aux = displaceX;

          Object.defineProperties(children_i.metrics, {
            "x" : { get : function() { 
              return this.offsetX; 
            } }, 
            "y" : { get : function() { 
              return this.offsetY; 
            } }, 

            "offsetX" : { get : function() { 
              return thisFormula.metrics.offsetX +thisFormula.metrics.paddingX +this.offsetX_aux +this.marginX; 
            } }, 
            "offsetY" : { get : function() { 
              return thisFormula.metrics.offsetY; 
            } },
          });

          displaceX += 2*children_i.metrics.marginX;
        }

        //////////////////////////////////////////////////////////
        if (children_i.nodeType == "superIndex") {
          let proportion = 4/5;
          let superIndex = children_i;
          superIndex.updateFormula();

          superIndex.metrics.marginX = superIndex.metrics.paddingX = superIndex.metrics.paddingY = 0;

          superIndex.metrics.offsetX_aux = displaceX;

          superIndex.metrics.prevChild = prevChild;

          Object.defineProperties(superIndex.metrics, {
            "x" : { get : function() { 
              return this.offsetX; 
            } }, 
            "y" : { get : function() { 
              return this.offsetY; 
            } },
            "offsetX" : { get : function() { 
              return thisFormula.metrics.offsetX +thisFormula.metrics.paddingX +this.offsetX_aux +this.marginX; 
            } }, 
          });
          
          if (prevChild.nodeType == "text") {
            Object.defineProperties(superIndex.metrics, {
              "offsetY" : { get : function() {
                return thisFormula.metrics.offsetY +this.ascent +(this.prevChild.metrics.descent -this.prevChild.metrics.ascent)/2 -this.h;
              } },
            });
          }
          //  -this.prevChild.metrics.ascent -this.descent + this.ascent
          else {
            Object.defineProperties(superIndex.metrics, {
              "offsetY" : { get : function() {
                return thisFormula.metrics.offsetY -this.prevChild.metrics.ascent -this.descent +this.h*proportion;
              } },
            });
          }

          superIndex.metrics.w += 2*superIndex.metrics.paddingX;
          superIndex.metrics.ascent  += superIndex.metrics.paddingY;
          superIndex.metrics.descent += superIndex.metrics.paddingY;
          superIndex.metrics.h += 2*superIndex.metrics.paddingY;

          superIndex.metrics.tmp_ascent = superIndex.metrics.h + (superIndex.metrics.prevChild.metrics.ascent - superIndex.metrics.prevChild.metrics.descent)/2;

          displaceX += 2*superIndex.metrics.marginX;
        }

        //////////////////////////////////////////////////////////
        else if (children_i.nodeType == "subIndex") {
          let subIndex = children_i;
          subIndex.updateFormula();

          subIndex.metrics.marginX = subIndex.metrics.paddingX = subIndex.metrics.paddingY = 0;

          subIndex.metrics.offsetX_aux = displaceX;

          subIndex.metrics.prevChild = prevChild;

          Object.defineProperties(subIndex.metrics, {
            "x" : { get : function() { 
              return this.offsetX; 
            } },
            "y" : { get : function() { 
              return this.offsetY; 
            } },

            "offsetX" : { get : function() { 
              return thisFormula.metrics.offsetX +thisFormula.metrics.paddingX +this.offsetX_aux; 
            } },
          });

          if (prevChild.nodeType == "text") {
            Object.defineProperties(subIndex.metrics, {
              "offsetY" : { get : function() { 
                return thisFormula.metrics.offsetY +this.ascent +(this.prevChild.metrics.descent -this.prevChild.metrics.ascent)*0.5;
              } },
            });
          }
          else {
            Object.defineProperties(subIndex.metrics, {
              "offsetY" : { get : function() { 
                return thisFormula.metrics.offsetY +this.prevChild.metrics.descent -this.descent;
              } },
            });
          }

          subIndex.metrics.w += subIndex.metrics.paddingX;
          subIndex.metrics.ascent  += subIndex.metrics.paddingY;
          subIndex.metrics.descent += subIndex.metrics.paddingY;
          subIndex.metrics.h += 2*subIndex.metrics.paddingY;

          thisFormula.metrics.descent = subIndex.metrics.ascent +(subIndex.metrics.prevChild.metrics.descent - subIndex.metrics.prevChild.metrics.ascent)/2 +subIndex.metrics.descent;

          displaceX += subIndex.metrics.marginX;
        }

        //////////////////////////////////////////////////////////
        else if (children_i.nodeType == "fraction") {
          let fraction = children_i;

          fraction.updateFormula();

          let components = fraction.children;
          let num = components[0];
          let den = components[1];

          fraction.metrics.marginX  = parseInt(0.5 + thisFormula.style.size*factorMarginH);
          fraction.metrics.paddingX = fraction.metrics.paddingY = 0;

          let maxWidth = Math.max(num.metrics.w, den.metrics.w) +2*fraction.metrics.paddingX;

          fraction.metrics.prevChild = prevChild;

          fraction.metrics.offsetX_aux = displaceX;
          let offsetY = parseInt(-prevChild.metrics.descent +4*prevChild.metrics.h/9);

          // fraction position
          Object.defineProperties(fraction.metrics, {
            "x" : { get : function() { 
              return this.offsetX; 
            } },
            "y" : { get : function() { 
              return this.offsetY +offsetY; 
            } },

            "offsetX" : { get : function() { 
              return thisFormula.metrics.offsetX +thisFormula.metrics.paddingX +this.marginX +this.offsetX_aux; 
            } },
            "offsetY" : { get : function() { 
              return thisFormula.metrics.offsetY -offsetY; 
            } },
          });

          // num position
          Object.defineProperties(num.metrics, {
            "parent" : { value : fraction },
            "maxWidth" : { value : maxWidth },

            "x" : { get : function() { 
              return this.offsetX; 
            } },
            "y" : { get : function() { 
              return this.offsetY; 
            } },

            "offsetX" : { get : function() { 
              return this.parent.metrics.offsetX + parseInt((this.maxWidth - this.w)/2); 
            } },
            "offsetY" : { get : function() { 
              return this.parent.metrics.offsetY - this.descent -this.parent.metrics.paddingY; 
            } },
          });

          // den position
          Object.defineProperties(den.metrics, {
            "parent" : { value : fraction },
            "maxWidth" : { value : maxWidth },

            "x" : { get : function() { 
              return this.offsetX; 
            } },
            "y" : { get : function() { 
              return this.offsetY; 
            } },

            "offsetX" : { get : function() { 
              return this.parent.metrics.offsetX + parseInt((this.maxWidth - this.w)/2); 
            } },
            "offsetY" : { get : function() { 
              return this.parent.metrics.offsetY + this.ascent + this.parent.metrics.paddingY; 
            } },
          });

          fraction.metrics.w = maxWidth;
          fraction.metrics.ascent  = num.metrics.h +offsetY +2*fraction.metrics.paddingY;
          fraction.metrics.descent = den.metrics.h -offsetY +2*fraction.metrics.paddingY;
          fraction.metrics.h = num.metrics.h + den.metrics.h +4*fraction.metrics.paddingY;

          displaceX += 2*fraction.metrics.marginX;
        }

        //////////////////////////////////////////////////////////
        else if (children_i.nodeType == "radical") {
          let radical = children_i;

          radical.updateFormula();

          let components = radical.children;
          let index = components[0];
          let radicand = components[1];

          radical.metrics.marginX  = parseInt(1.5 + thisFormula.style.size*factorMarginH);
          radical.metrics.paddingX = parseInt(1.5 + thisFormula.style.size*factorPaddingH);
          radical.metrics.paddingY = parseInt(1.5 + thisFormula.style.size*factorPaddingV);

          radical.metrics.offsetX_aux = displaceX;
          // radical position
          Object.defineProperties(radical.metrics, {
            "x" : { get : function() { 
              return this.offsetX; 
            } },
            "y" : { get : function() { 
              return this.offsetY; 
            } },

            "offsetX" : { get : function() { 
              return thisFormula.metrics.offsetX +thisFormula.metrics.paddingX +this.marginX +this.offsetX_aux; 
            } },
            "offsetY" : { get : function() { 
              return thisFormula.metrics.offsetY; 
            } },
          });

          //////////////////////////////////
          // w=772, h=1000 radicalSign
          let fontSize = radical.style.size;
          radical.radicalSign = {
            w : fontSize,
            scaleX : fontSize/722,
            scaleY : radicand.metrics.h/1000,
          };
          let displaceIndex = parseInt(index.metrics.w - 2*radical.radicalSign.w/3);

          Object.defineProperties(radical.radicalSign, {
            "parent" : { value : radical },
            "displaceIndex" : { value : displaceIndex },

            "x" : { get: function() { 
              return this.parent.metrics.offsetX +this.parent.metrics.paddingX + Math.max(this.displaceIndex, 0); 
            } },
            "y" : { get: function() { 
              return thisFormula.metrics.offsetY -radicand.metrics.ascent; 
            } },
          });

          // index position
          Object.defineProperties(index.metrics, {
            "parent" : { value : radical },
            "displaceIndex" : { value : displaceIndex },
            "fontSize" : { value : fontSize },

            "x" : { get : function() { 
              return this.offsetX; 
            } },
            "y" : { get : function() { 
              return this.offsetY; 
            } },

            "offsetX" : { get : function() { 
              return this.parent.metrics.offsetX +this.parent.metrics.paddingX + Math.max(this.displaceIndex, 0) -this.displaceIndex; 
            } },
            "offsetY" : { get : function() { 
              return thisFormula.metrics.offsetY -this.descent -2*this.fontSize/5; 
            } },
          });

          // radicand position
          Object.defineProperties(radicand.metrics, {
            "parent" : { value : radical },
            "displaceIndex" : { value : displaceIndex },

            "x" : { get : function() { 
              return this.offsetX; 
            } },
            "y" : { get : function() { 
              return this.offsetY; 
            } },

            "offsetX" : { get : function() { 
              return this.parent.metrics.offsetX +this.parent.metrics.paddingX +this.parent.radicalSign.w +Math.max(this.displaceIndex, 0) 
            } },
            "offsetY" : { get : function() { 
              return thisFormula.metrics.offsetY; 
            } },
          });
          
          let indexWidth = (index.metrics.w < 2*radical.radicalSign.w/3) ? radical.radicalSign.w : parseInt(index.metrics.w+radical.radicalSign.w/3);

          radical.metrics.w = indexWidth +2*radical.metrics.paddingX + radicand.metrics.w;
          radical.metrics.ascent = Math.max(radicand.metrics.ascent, (index.metrics.h +2*fontSize/5)) +radical.metrics.paddingY;

          radical.metrics.descent = radicand.metrics.descent +radical.metrics.paddingY;
          radical.metrics.h = radical.metrics.ascent + radical.metrics.descent;

          displaceX += 2*radical.metrics.marginX;
        }

        //////////////////////////////////////////////////////////
        else if (children_i.nodeType == "sum") {
          let sum = children_i;

          sum.updateFormula();

          let components = sum.children;
          let sumFrom = components[0];
          let sumTo   = components[1];
          let sumWhat = components[2];

          sum.metrics.marginX  = parseInt(1.5 + thisFormula.style.size*factorMarginH);
          sum.metrics.paddingX = parseInt(1.5 + thisFormula.style.size*factorPaddingH);
          sum.metrics.paddingY = parseInt(1.5 + thisFormula.style.size*factorPaddingV);

          sum.metrics.offsetX_aux = displaceX;

          // sum position
          Object.defineProperties(sum.metrics, {
            "x" : { get : function() { 
              return this.offsetX; 
            } },
            "y" : { get : function() { 
              return this.offsetY; 
            } },

            "offsetX" : { get : function() { 
              return thisFormula.metrics.offsetX +thisFormula.metrics.paddingX +this.marginX +this.offsetX_aux;
            } },
            "offsetY" : { get : function() { 
              return thisFormula.metrics.offsetY; 
            } },
          });

          //////////////////////////////////
          // w=780, h=1000
          let tmpMetric = getFontMetrics(children_i.style.toString());
          
          let sigmaHeight = parseInt(tmpMetric.h*1.2);
          let sigmaWidth  = parseInt(0.5 +sigmaHeight*780/1000);
          sum.sigmaSign = {
            w : sigmaWidth,
            h : sigmaHeight,
            scale : sigmaHeight/1000,
          };
          let sumWidth = Math.max(sumTo.metrics.w, sumFrom.metrics.w, sum.sigmaSign.w);

          sum.sigmaSign.parent = sum;
          Object.defineProperties(sum.sigmaSign, {
            "sumWidth" : { value : sumWidth },

            "x" : { get: function() { 
              return this.parent.metrics.offsetX + this.parent.metrics.paddingX +parseInt((this.sumWidth - this.w)/2); 
            } },
            "y" : { get: function() { 
              return thisFormula.metrics.offsetY +tmpMetric.descent -(this.h +tmpMetric.h)/2; 
            } },
          });

          let newBaselineTo = tmpMetric.descent -sumTo.metrics.descent -(sigmaHeight +tmpMetric.h)/2 -sum.metrics.paddingY;

          // sumTo position
          Object.defineProperties(sumTo.metrics, {
            "parent"   : { value : sum },
            "sumWidth" : { value : sumWidth },
            "newBaselineTo" : { value : newBaselineTo },

            "x" : { get : function() { 
              return this.offsetX; 
            } },
            "y" : { get : function() { 
              return this.offsetY; 
            } },

            "offsetX" : { get : function() { 
              return this.parent.metrics.offsetX + this.parent.metrics.paddingX +parseInt((this.sumWidth - this.w)/2); 
            } },
            "offsetY" : { get : function() { 
              return thisFormula.metrics.offsetY + this.newBaselineTo; 
            } },
          });

          let newBaselineFrom = sumFrom.metrics.ascent +tmpMetric.descent +(sigmaHeight -tmpMetric.h)/2 +sum.metrics.paddingY;

          // sumFrom position
          Object.defineProperties(sumFrom.metrics, {
            "parent"   : { value : sum },
            "sumWidth" : { value : sumWidth },
            "newBaselineFrom" : { value : newBaselineFrom },

            "x" : { get : function() { 
              return this.offsetX; 
            } },
            "y" : { get : function() { 
              return this.offsetY; 
            } },

            "offsetX" : { get : function() { 
              return this.parent.metrics.offsetX + this.parent.metrics.paddingX +parseInt((this.sumWidth - this.w)/2); 
            } },
            "offsetY" : { get : function() { 
              return thisFormula.metrics.offsetY + this.newBaselineFrom; 
            } },
          });

          // sumWhat position
          Object.defineProperties(sumWhat.metrics, {
            "parent"   : { value : sum },
            "sumWidth" : { value : sumWidth },

            "x" : { get : function() { 
              return this.offsetX; 
            } },
            "y" : { get : function() { 
              return this.offsetY; 
            } },

            "offsetX" : { get : function() { 
              return this.parent.metrics.offsetX + 2*this.parent.metrics.paddingX +this.sumWidth; 
            } },
            "offsetY" : { get : function() { 
              return thisFormula.metrics.offsetY; 
            } },
          });

          sum.metrics.w = sumWidth + sumWhat.metrics.w +3*sum.metrics.paddingX;
          sum.metrics.ascent  = Math.max( sumWhat.metrics.ascent, (-newBaselineTo +sumTo.metrics.ascent) ) +sum.metrics.paddingY;
          sum.metrics.descent = Math.max( sumWhat.metrics.descent, (newBaselineFrom +sumFrom.metrics.descent) ) +sum.metrics.paddingY;
          sum.metrics.h = sum.metrics.ascent + sum.metrics.descent;

          displaceX += 2*sum.metrics.marginX;
        }
        
        //////////////////////////////////////////////////////////
        else if (children_i.nodeType == "integral") {
          let integral = children_i;

          integral.updateFormula();

          let components = integral.children;
          let integralFrom = components[0];
          let integralTo   = components[1];
          let integralWhat = components[2];

          integral.metrics.marginX  = parseInt(1.5 + thisFormula.style.size*factorMarginH);
          integral.metrics.paddingX = parseInt(1.5 + thisFormula.style.size*factorPaddingH);
          integral.metrics.paddingY = parseInt(1.5 + thisFormula.style.size*factorPaddingV);

          integral.metrics.offsetX_aux = displaceX;
          // integral position
          Object.defineProperties(integral.metrics, {
            "x" : { get : function() { 
              return this.offsetX; 
            } },
            "y" : { get : function() { 
              return this.offsetY; 
            } },

            "offsetX" : { get : function() { 
              return thisFormula.metrics.offsetX +thisFormula.metrics.paddingX +this.marginX +this.offsetX_aux; 
            } },
            "offsetY" : { get : function() { 
              return thisFormula.metrics.offsetY; 
            } },
          });

          //////////////////////////////////
          // w=529, h=1000
          let tmpMetric = getFontMetrics(children_i.style.toString());

          let integralHeight = parseInt(tmpMetric.h*1.2);
          let integralWidth  = parseInt(10.5 +integralHeight*529/1000);
          integral.sign = {
            w : integralWidth,
            h : integralHeight,
            scale : integralHeight/1000,
          };

          integral.sign.parent = integral;
          Object.defineProperties(integral.sign, {
            "x" : { get: function() { 
              return this.parent.metrics.offsetX + this.parent.metrics.paddingX; 
            } },
            "y" : { get: function() { 
              return thisFormula.metrics.offsetY +tmpMetric.descent -(this.h +tmpMetric.h)/2; 
            } },
          });

          let newBaselineTo = tmpMetric.descent -(integralHeight + tmpMetric.h)/2 -integralTo.metrics.descent +integralHeight/3;

          // integralTo position
          Object.defineProperties(integralTo.metrics, {
            "parent" : { value : integral },
            "integralWidth" : { value : integralWidth },
            "newBaselineTo" : { value : newBaselineTo },

            "x" : { get : function() { 
              return this.offsetX; 
            } },
            "y" : { get : function() { 
              return this.offsetY; 
            } },

            "offsetX" : { get : function() { 
              return this.parent.metrics.offsetX + this.parent.metrics.paddingX +parseInt(4*this.integralWidth/5); 
            } },
            "offsetY" : { get : function() { 
              return thisFormula.metrics.offsetY + this.newBaselineTo; 
            } },
          });

          let newBaselineFrom = tmpMetric.descent +integralFrom.metrics.ascent/2;

          // integralFrom position
          Object.defineProperties(integralFrom.metrics, {
            "parent" : { value : integral },
            "integralWidth"   : { value : integralWidth },
            "newBaselineFrom" : { value : newBaselineFrom },

            "x" : { get : function() { 
              return this.offsetX; 
            } },
            "y" : { get : function() { 
              return this.offsetY; 
            } },

            "offsetX" : { get : function() { 
              return this.parent.metrics.offsetX + this.parent.metrics.paddingX +parseInt(2*this.integralWidth/5); 
            } },
            "offsetY" : { get : function() { 
              return thisFormula.metrics.offsetY + this.newBaselineFrom; 
            } },
          });

          let whatDisplace = Math.max( parseInt(3*integralWidth/5) + integralTo.metrics.w, parseInt(2*integralWidth/5 + integralFrom.metrics.w) ) +integral.metrics.paddingX;

          // integralWhat position
          Object.defineProperties(integralWhat.metrics, {
            "parent" : { value : integral },
            "whatDisplace" : { value : whatDisplace },

            "x" : { get : function() { 
              return this.offsetX; 
            } },
            "y" : { get : function() { 
              return this.offsetY; 
            } },

            "offsetX" : { get : function() { 
              return this.parent.metrics.offsetX + this.parent.metrics.paddingX +this.whatDisplace; 
            } },
            "offsetY" : { get : function() { 
              return thisFormula.metrics.offsetY; 
            } },
          });

          integral.metrics.w = whatDisplace + integralWhat.metrics.w +2*integral.metrics.paddingX;
          integral.metrics.ascent = Math.max( integralWhat.metrics.ascent, (-newBaselineTo +integralTo.metrics.ascent) ) +integral.metrics.paddingY;
          integral.metrics.descent = Math.max( integralWhat.metrics.descent, (newBaselineFrom +integralFrom.metrics.descent), integralHeight -integral.metrics.ascent ) +integral.metrics.paddingY;
          integral.metrics.h = Math.max(integral.metrics.ascent + integral.metrics.descent, integralHeight);

          displaceX += 2*integral.metrics.marginX;
        }

        //////////////////////////////////////////////////////////
        else if (children_i.nodeType == "prod") {
          let prod = children_i;
        
          prod.updateFormula();
        
          let components = prod.children;
          let prodFrom = components[0];
          let prodTo   = components[1];
          let prodWhat = components[2];
        
          prod.metrics.marginX  = parseInt(1.5 + thisFormula.style.size*factorMarginH);
          prod.metrics.paddingX = parseInt(1.5 + thisFormula.style.size*factorPaddingH);
          prod.metrics.paddingY = parseInt(1.5 + thisFormula.style.size*factorPaddingV);
        
          prod.metrics.offsetX_aux = displaceX;
        
          // prod position
          Object.defineProperties(prod.metrics, {
            "x" : { get : function() { 
              return this.offsetX; 
            } },
            "y" : { get : function() { 
              return this.offsetY;
            } },
        
            "offsetX" : { get : function() { 
              return thisFormula.metrics.offsetX +thisFormula.metrics.paddingX +this.marginX +this.offsetX_aux; 
            } },
            "offsetY" : { get : function() { 
              return thisFormula.metrics.offsetY; 
            } },
          });
        
          //////////////////////////////////
          // w=876, h=1000
          let tmpMetric = getFontMetrics(children_i.style.toString());
          
          let piHeight = parseInt(tmpMetric.h*1.2);
          let piWidth  = parseInt(0.5 +piHeight*876/1000);
          prod.piSign = {
            w : piWidth,
            h : piHeight,
            scale : piHeight/1000,
          };
          let prodWidth = Math.max(prodTo.metrics.w, prodFrom.metrics.w, prod.piSign.w);
        
          prod.piSign.parent = prod;
          Object.defineProperties(prod.piSign, {
            "prodWidth" : { value : prodWidth },
        
            "x" : { get: function() { 
              return this.parent.metrics.offsetX + this.parent.metrics.paddingX +parseInt((this.prodWidth - this.w)/2); 
            } },
            "y" : { get: function() { 
              return thisFormula.metrics.offsetY +tmpMetric.descent -(this.h +tmpMetric.h)/2; 
            } },
          });
        
          let newBaselineTo = tmpMetric.descent -prodTo.metrics.descent -(piHeight +tmpMetric.h)/2 -prod.metrics.paddingY;
        
          // prodTo position
          Object.defineProperties(prodTo.metrics, {
            "parent" : { value : prod },
            "prodWidth" : { value : prodWidth },
            "newBaselineTo" : { value : newBaselineTo },
        
            "x" : { get : function() { 
              return this.offsetX; 
            } },
            "y" : { get : function() { 
              return this.offsetY; 
            } },
        
            "offsetX" : { get : function() { return this.parent.metrics.offsetX + this.parent.metrics.paddingX +parseInt((this.prodWidth - this.w)/2); } },
            "offsetY" : { get : function() { return thisFormula.metrics.offsetY + this.newBaselineTo; } },
          });
        
          let newBaselineFrom = prodFrom.metrics.ascent +tmpMetric.descent +(piHeight -tmpMetric.h)/2 +prod.metrics.paddingY;
        
          // prodFrom position
          Object.defineProperties(prodFrom.metrics, {
            "parent" : { value : prod },
            "prodWidth" : { value : prodWidth },
            "newBaselineFrom" : { value : newBaselineFrom },
        
            "x" : { get : function() { 
              return this.offsetX; 
            } },
            "y" : { get : function() { 
              return this.offsetY; 
            } },
        
            "offsetX" : { get : function() { 
              return this.parent.metrics.offsetX + this.parent.metrics.paddingX +parseInt((this.prodWidth - this.w)/2); 
            } },
            "offsetY" : { get : function() { 
              return thisFormula.metrics.offsetY + this.newBaselineFrom; 
            } },
          });
        
          // prodWhat position
          Object.defineProperties(prodWhat.metrics, {
            "parent" : { value : prod },
            "prodWidth" : { value : prodWidth },
        
            "x" : { get : function() { 
              return this.offsetX; 
            } },
            "y" : { get : function() { 
              return this.offsetY; 
            } },
        
            "offsetX" : { get : function() { 
              return this.parent.metrics.offsetX + 2*this.parent.metrics.paddingX +this.prodWidth; 
            } },
            "offsetY" : { get : function() { 
              return thisFormula.metrics.offsetY; 
            } },
          });
        
          prod.metrics.w = prodWidth + prodWhat.metrics.w +3*prod.metrics.paddingX;
          prod.metrics.ascent  = Math.max( prodWhat.metrics.ascent, (-newBaselineTo +prodTo.metrics.ascent) ) +prod.metrics.paddingY;
          prod.metrics.descent = Math.max( prodWhat.metrics.descent, (newBaselineFrom +prodFrom.metrics.descent) ) +prod.metrics.paddingY;
          prod.metrics.h = prod.metrics.ascent + prod.metrics.descent;
        
          displaceX += 2*prod.metrics.marginX;
        }

        //////////////////////////////////////////////////////////
        else if (children_i.nodeType == "limit") {
          let limit = children_i;

          limit.updateFormula();

          let components = limit.children;
          let limitFrom = components[0];
          let limitTo   = components[1];
          let limitWhat = components[2];

          limit.metrics.marginX  = parseInt(1.5 + thisFormula.style.size*factorMarginH);
          limit.metrics.paddingX = parseInt(1.5 + thisFormula.style.size*factorPaddingH);
          limit.metrics.paddingY = parseInt(1.5 + thisFormula.style.size*factorPaddingV);

          limit.metrics.offsetX_aux = displaceX;
          // limit position
          Object.defineProperties(limit.metrics, {
            "x" : { get : function() { 
              return this.offsetX; 
            } },
            "y" : { get : function() { 
              return this.offsetY; 
            } },

            "offsetX" : { get : function() { 
              return thisFormula.metrics.offsetX +thisFormula.metrics.paddingX +this.marginX +this.offsetX_aux; 
            } },
            "offsetY" : { get : function() { 
              return thisFormula.metrics.offsetY; 
            } },
          });

          //////////////////////////////////
          children_style = children_i.style.toString();
          let tmpMetric = getFontMetrics(children_style);
          let limitTextWidth = parseInt(0.5 + descartesJS.getTextWidth("lím", children_style));
          let arrowWidth = parseInt(0.5 + descartesJS.getTextWidth("→", children_style));

          let limitWidth = Math.max(limitTextWidth, limitFrom.metrics.w + arrowWidth + limitTo.metrics.w);

          limit.limitText = {
            parent: limit,
          };
          Object.defineProperties(limit.limitText, {
            "limitWidth" : { value : limitWidth },
            "limitTextWidth" : { value : limitTextWidth },

            "x" : { get : function() { 
              return this.parent.metrics.offsetX + this.parent.metrics.paddingX + (this.limitWidth - this.limitTextWidth)/2 
            } },
          });

          let newBaseline = tmpMetric.descent +Math.max(limitFrom.metrics.ascent, limitTo.metrics.ascent, 2*tmpMetric.ascent/3) +limit.metrics.paddingY;

          limit.limitArrow = {
            parent: limit,
          };
          Object.defineProperties(limit.limitArrow, {
            "newBaseline" : { value : newBaseline },

            "x" : { get : function() { 
              return this.parent.metrics.offsetX + this.parent.metrics.paddingX +limitFrom.metrics.w;
            } },
            "y" : { get : function() { 
              return thisFormula.metrics.offsetY + this.newBaseline; 
            } },
          });

          // limitFrom position
          Object.defineProperties(limitFrom.metrics, {
            "parent" : { value : limit },
            "newBaseline" : { value : newBaseline },

            "x" : { get : function() { 
              return this.offsetX; 
            } },
            "y" : { get : function() { 
              return this.offsetY; 
            } },

            "offsetX" : { get : function() { 
              return this.parent.metrics.offsetX + this.parent.metrics.paddingX; 
            } },
            "offsetY" : { get : function() { 
              return thisFormula.metrics.offsetY + this.newBaseline; 
            } },
          });

          // limitTo position
          Object.defineProperties(limitTo.metrics, {
            "parent" : { value : limit },
            "arrowWidth" : { value : arrowWidth },
            "newBaseline" : { value : newBaseline },

            "x" : { get : function() { 
              return this.offsetX; 
            } },
            "y" : { get : function() { 
              return this.offsetY; 
            } },
            
            "offsetX" : { get : function() { 
              return this.parent.metrics.offsetX + this.parent.metrics.paddingX + limitFrom.metrics.w + this.arrowWidth; 
            } },
            "offsetY" : { get : function() { 
              return thisFormula.metrics.offsetY + this.newBaseline; 
            } },
          });

          // limitWhat position
          Object.defineProperties(limitWhat.metrics, {
            "parent" : { value : limit },
            "limitWidth" : { value : limitWidth },

            "x" : { get : function() { 
              return this.offsetX; 
            } },
            "y" : { get : function() { 
              return this.offsetY; 
            } },
            
            "offsetX" : { get : function() { 
              return this.parent.metrics.offsetX + 2*this.parent.metrics.paddingX + this.limitWidth; 
            } },
            "offsetY" : { get : function() { 
              return thisFormula.metrics.offsetY;
            } },
          });

          limit.metrics.w = limitWidth + limitWhat.metrics.w +3*limit.metrics.paddingX;
          limit.metrics.ascent = Math.max(limitWhat.metrics.ascent, tmpMetric.ascent) +limit.metrics.paddingY;
          let baseline_displace = 0;
          let max_descent = Math.max(limitFrom.metrics.descent, limitTo.metrics.descent, limitWhat.metrics.descent);
          if ((limitFrom.metrics.h != 0) || (limitTo.metrics.h != 0)) {   
            baseline_displace = newBaseline;
            max_descent = Math.max(limitFrom.metrics.descent, limitTo.metrics.descent, (max_descent-baseline_displace));
          }
          limit.metrics.descent = baseline_displace +max_descent  +limit.metrics.paddingY;
          limit.metrics.h = limit.metrics.ascent + limit.metrics.descent;

          displaceX += 2*limit.metrics.marginX;
        }

        //////////////////////////////////////////////////////////
        else if (children_i.nodeType == "matrix") {
          let matrix = children_i;

          matrix.updateFormula();
          
          let components = matrix.children;
          let rows = matrix.rows;
          let cols = matrix.columns;

          matrix.metrics.marginX  = parseInt(1.5 + thisFormula.style.size*factorMarginH);
          matrix.metrics.paddingX = parseInt(5   + thisFormula.style.size*factorPaddingH);
          matrix.metrics.paddingY = parseInt(1.5 + thisFormula.style.size*factorPaddingV);

          matrix.metrics.offsetX_aux = displaceX;
          // matrix position
          Object.defineProperties(matrix.metrics, {
            "x" : { get : function() { 
              return this.offsetX; 
            } },
            "y" : { get : function() { 
              return this.offsetY; 
            } },

            "offsetX" : { get : function() { 
              return thisFormula.metrics.offsetX +thisFormula.metrics.paddingX +this.marginX +this.offsetX_aux; 
            } },
            "offsetY" : { get : function() { 
              return thisFormula.metrics.offsetY; 
            } },
          });
          
          //////////////////////////////////
          let tmpMetric = getFontMetrics(children_i.style.toString());

          let rowsH = [];
          let colsW = [];

          let index_row;
          let index_col;

          // get the max height of the rows and the max width of the columns
          for (let j=0, k=rows*cols; j<k; j++) {
            index_row = parseInt(j/cols);
            index_col = j % cols;
            
            rowsH[index_row] = Math.max(rowsH[index_row] || 0, components[j].metrics.h);
            colsW[index_col] = Math.max(colsW[index_col] || 0, components[j].metrics.w);
          }

          let matrixW = (1+cols)*matrix.metrics.paddingX;
          for (let j=0; j<cols; j++) {
            matrixW += colsW[j];
          };

          let matrixH = (1+rows)*matrix.metrics.paddingY;
          for (let j=0; j<rows; j++) {
            matrixH += rowsH[j];
          };
          
          let dispY = tmpMetric.descent - tmpMetric.h/2;

          for (let j=0, k=rows*cols; j<k; j++) {
            index_row = parseInt(j/cols);
            index_col = j % cols;

            components[j].metrics.offsetX_aux = partialSum(colsW, index_col) + (colsW[index_col] - components[j].metrics.w)/2 +index_col*matrix.metrics.paddingX;
            components[j].metrics.offsetY_aux = partialSum(rowsH, index_row) + (rowsH[index_row] - components[j].metrics.h)/2 +(1+index_row)*matrix.metrics.paddingY;

            Object.defineProperties(components[j].metrics, {
              "parent"  : { value : matrix },
              "matrixH" : { value : matrixH },
              "dispY"   : { value : dispY },

              "x" : { get : function() { 
                return this.offsetX; 
              } },
              "y" : { get : function() {
                return this.offsetY; 
              } },

              "offsetX" : { get : function() { 
                return this.parent.metrics.offsetX + this.parent.metrics.paddingX + this.offsetX_aux; 
              } },
              "offsetY" : { get : function() { 
                return thisFormula.metrics.offsetY - this.matrixH/2 + this.ascent + this.offsetY_aux + this.dispY; 
              } },
            });
          }

          matrix.metrics.w = matrixW ;
          matrix.metrics.ascent  = matrixH/2 -dispY;
          matrix.metrics.descent = matrixH/2 +dispY;
          matrix.metrics.h = matrix.metrics.ascent + matrix.metrics.descent;

          displaceX += 2*matrix.metrics.marginX;
        }
        
        //////////////////////////////////////////////////////////
        else if (children_i.nodeType == "defparts") {
          let defparts = children_i;

          defparts.updateFormula();

          let components = children_i.children;
          let parts = children_i.parts;

          defparts.metrics.marginX  = parseInt(1.5 + thisFormula.style.size*factorMarginH);
          defparts.metrics.paddingX = parseInt(1.5 + thisFormula.style.size*factorPaddingH);
          defparts.metrics.paddingY = parseInt(1.5 + thisFormula.style.size*factorPaddingV);

          defparts.metrics.offsetX_aux = displaceX;
          // defparts position
          Object.defineProperties(defparts.metrics, {
            "parent" : { value : thisFormula },

            "x" : { get : function() { 
              return this.offsetX -2*this.marginX; 
            } },
            "y" : { get : function() { 
              return this.offsetY; 
            } },
            
            "offsetX" : { get : function() { 
              return thisFormula.metrics.offsetX +thisFormula.metrics.paddingX +3*this.marginX +this.offsetX_aux; 
            } },
            "offsetY" : { get : function() { 
              return thisFormula.metrics.offsetY; 
            } },
          });

          //////////////////////////////////
          let tmpMetric = getFontMetrics(children_i.style.toString());

          let defpartsW = 0;
          let defpartsH = defparts.metrics.paddingY;
          let dispY = tmpMetric.descent - tmpMetric.h/2;

          for (let j=0; j<parts; j++) {
            components[j].metrics.offsetY_aux = defpartsH;

            defpartsW = Math.max(defpartsW, components[j].metrics.w);
            defpartsH += components[j].metrics.h +defparts.metrics.paddingY;
            
            Object.defineProperties(components[j].metrics, {
              "parent" : { value : defparts },
              "dispY" : { value : dispY },

              "x" : { get : function() { 
                return this.offsetX; 
              } },
              "y" : { get : function() { 
                return this.offsetY; 
              } },
              
              "offsetX" : { get : function() { 
                return this.parent.metrics.offsetX + this.parent.metrics.paddingX; 
              } },
              "offsetY" : { get : function() { 
                return thisFormula.metrics.offsetY - this.parent.metrics.defpartsH/2 +this.ascent +this.offsetY_aux + this.dispY; 
              } },
            });
          }
          defparts.metrics.defpartsH = defpartsH;

          defparts.metrics.w = defpartsW +4*defparts.metrics.paddingX;
          defparts.metrics.ascent  = defpartsH/2 -dispY;
          defparts.metrics.descent = defpartsH/2 +dispY;
          defparts.metrics.h = defparts.metrics.ascent + defparts.metrics.descent;

          displaceX += 2*defparts.metrics.marginX;
        }

        //////////////////////////////////////////////////////////
        else if ( ["numerator", "denominator", "index", "radicand", "from", "to", "what", "element"].includes(children_i.nodeType) ) {
          children_i.updateFormula();

          children_i.metrics.paddingX = parseInt(1.5 + thisFormula.style.size*factorPaddingH);
          children_i.metrics.paddingY = parseInt(1.5 + thisFormula.style.size*factorPaddingV);

          children_i.metrics.ascent  += children_i.metrics.paddingY;
          children_i.metrics.descent += children_i.metrics.paddingY;
          children_i.metrics.h = children_i.metrics.ascent + children_i.metrics.descent;

          if ((children_i.children.length == 1) && (children_i.children[0].nodeType == "text") && (children_i.children[0].value == "")) {
             children_i.metrics.w = 0;
             if (!descartesJS.in_editor) {
               children_i.metrics.ascent = children_i.metrics.descent = children_i.metrics.h = 0;
             }
          }
          else {
            children_i.metrics.w += 2*children_i.metrics.paddingX;
          }
        }

        //////////////////////////////////////////////////////////
        // assign the previous child
        prevChild = children_i;

        //////////////////////////////////////////////////////////

        let tmp_ascent = children_i.metrics.tmp_ascent || children_i.metrics.ascent;
        thisFormula.metrics.ascent  = Math.max(thisFormula.metrics.ascent, tmp_ascent);
        thisFormula.metrics.descent = Math.max(thisFormula.metrics.descent, children_i.metrics.descent);

        thisFormula.metrics.w += children_i.metrics.w +2*children_i.metrics.marginX;
        thisFormula.metrics.h = thisFormula.metrics.ascent + thisFormula.metrics.descent;
        displaceX += children_i.metrics.w;
      }
    }

    /**
     * 
     */
    justifyAux(width) {
      // when normalize some times before a formula it adds a text node with value empty, if the line finish with this node, then ignore it
      const last = this.children[this.children.length-1];
      const ignoreEmptyAtEnd = ((last.nodeType == "text") && (last.value == "")) ? 1 : 0;

      // count the spaces at the end of the text to  discard them
      let space_at_end = 0;
      for (let i=this.children.length-1-ignoreEmptyAtEnd; i>=0; i--) {
        // when finds a node that isn't a space leave the for
        if (this.children[i].nodeType != "space") {
          break;
        }
        space_at_end++;
      }

      // count the space children
      let spaces = 0;
      let textWidth = 0;
      for (let i=0, l=this.children.length-space_at_end-ignoreEmptyAtEnd; i<l; i++) {
        if (this.children[i].nodeType == "space") {
          spaces++;
        }
        else {
          textWidth += this.children[i].metrics.w;
        }
      }

      this.updateLine( (width - textWidth)/spaces );
    }

    /**
     * 
     */
    drawTextBlock(ctx) {
      ctx.fillStyle = externalColor;

      // active shadow
      ctx.shadowBlur    = this.style.shadowBlur;
      ctx.shadowOffsetX = this.style.shadowOffsetX;
      ctx.shadowOffsetY = this.style.shadowOffsetY;
      ctx.shadowColor   = this.style.shadowColor;
      // active shadow

      for (let child_i of this.children) {
        child_i.draw(ctx);
      }

      // reset the shadow color to prevent drawing shadows in other shapes
      ctx.shadowColor = "transparent";
    }

    /**
     * 
     */
    drawTextLineBlock(ctx) {
      for (let child_i of this.children) {
        inside_formula = false;
        child_i.draw(ctx);
      }
    }

    /**
     * 
     */
    drawText(ctx) {
      if (this.value === "") {
        return;
      }

      const { x, y } = this.metrics;

      ctx.fillStyle = (this.style.color) ? ((this.style.color.getColor) ? this.style.color.getColor() : this.style.color) : externalColor;

      ctx.font = this.style.toString((!this.isPlain) ? inside_formula : false);

      ctx.beginPath();

      if (this.style.overline) {
        ctx.rect(x, y -this.metrics.ascent +parseInt(1 +this.style.size/25), this.metrics.w, parseInt(1 +this.style.size/25) );
        ctx.fill();
      }
      if (this.style.underline) {
        ctx.rect(x, y +parseInt(1 +this.style.size/10), this.metrics.w, parseInt(1 +this.style.size/25) );
        ctx.fill();
      }
      if (this.style.border) {
        let tmpStroke = ctx.strokeStyle;
        ctx.lineWidth = (this.style.border_size && parseInt(this.style.border_size)>0) ? parseInt(this.style.border_size) : 1 + parseInt(this.style.size/8);
        ctx.lineJoin = "round";
        ctx.miterLimit = 2;
        ctx.strokeStyle = this.style.border.getColor();
        ctx.strokeText(this.value, x, y);
        ctx.strokeStyle = tmpStroke;
      }

      ctx.fillText(this.value, x, y);

      // drawBorder
      /**
      this.drawBorder(ctx, "red");

      ctx.beginPath();
      ctx.strokeStyle = "#ff0000";
      ctx.lineWidth = 1;
      ctx.rect(parseInt(this.metrics.x) +0.5, parseInt(this.metrics.y -this.metrics.ascent) +0.5, this.metrics.w, this.metrics.h);
      ctx.stroke();

      ctx.beginPath();
      ctx.strokeStyle = "#0000ff";
      ctx.lineWidth = 1;
      ctx.moveTo(parseInt(this.metrics.x), parseInt(this.metrics.y));
      ctx.lineTo(parseInt(this.metrics.x + this.metrics.w), parseInt(this.metrics.y));
      ctx.stroke();
      */
    }

    /**
     * 
     */
    drawBig(ctx) {
      const { x, y } = this.metrics;

      if (this.style.border) {
        ctx.save();

        ctx.lineWidth = (this.style.border_size && parseInt(this.style.border_size)>0) ? parseInt(this.style.border_size) : 1 + parseInt(this.style.size/8);
        ctx.lineJoin = "round";
        ctx.miterLimit = 2;
        ctx.strokeStyle = this.style.border.getColor();
        ctx.font = this.style.toString(inside_formula);
        ctx.translate(x, y + this.metrics.h/this.metrics.adjust);
        ctx.scale(this.scaleX, this.scaleY);
        ctx.strokeText(this.value, 0, 0);
        ctx.restore();
      }

      ctx.fillStyle = (this.style.color) ? ((this.style.color.getColor) ? this.style.color.getColor() : this.style.color) : externalColor;

      ctx.save();
      ctx.font = this.style.toString(inside_formula);
      ctx.translate(x, y + this.metrics.h/this.metrics.adjust);
      ctx.scale(this.scaleX, this.scaleY);
      ctx.fillText(this.value, 0, 0);
      ctx.restore();

      // this.drawBorder(ctx, "black")
    }

    /**
     * 
     */
    drawWord(ctx) {
      for (let child_i of this.children) {
        child_i.draw(ctx);
      }
    }

    /**
     * 
     */
    drawSpace(ctx) {
      const { x, y } = this.metrics;

      if (this.style.overline) {
        ctx.rect(x, y -this.metrics.ascent +parseInt(1 +this.style.size/25), this.metrics.w, parseInt(1 +this.style.size/25) );
        ctx.fill();
      }
      if (this.style.underline) {
        ctx.rect(x, y +parseInt(1 +this.style.size/10), this.metrics.w, parseInt(1 +this.style.size/25) );
        ctx.fill();
      }
    }

    /**
     * 
     */
    drawDynamicText(ctx) {
      let x = this.metrics.x + this.metrics.paddingX;
      let y = this.metrics.y;

      ctx.fillStyle = (this.style.color) ? ((this.style.color.getColor) ? this.style.color.getColor() : this.style.color) : externalColor;
      ctx.font = this.style.toString(inside_formula);

      ctx.beginPath();

      if (this.style.overline) {
        ctx.rect(x, y -this.metrics.ascent +parseInt(1 +this.style.size/25), this.metrics.w, parseInt(1 +this.style.size/25) );
        ctx.fill();
      }
      if (this.style.underline) {
        ctx.rect(x, y +parseInt(1 +this.style.size/10), this.metrics.w, parseInt(1 +this.style.size/25) );
        ctx.fill();
      }

      ctx.fillText(this.evalValue, x, y);

      // this.drawBorder(ctx, "blue");
    }

    /**
     * 
     */
    drawHyperlink(ctx) {
      const { x, y } = this.metrics;

      this.ctx = ctx;
      // add a position to the click catcher div
      if (!this.clickCatcher.parentNode) {
        // ctx.canvas.parentNode.appendChild(this.clickCatcher);
        if (ctx.canvas.nextSibling.className) {
          ctx.canvas.parentNode.insertBefore(this.clickCatcher, ctx.canvas.nextSibling.nextSibling);
        }
        else {
          ctx.canvas.parentNode.insertBefore(this.clickCatcher, ctx.canvas.nextSibling);
        }
      }
      this.clickCatcher.style.left = x + "px";
      this.clickCatcher.style.top  = (y - this.metrics.ascent) + "px";

      ctx.fillStyle = "blue";

      if (this.click) {
        // cover the previous text when click
        ctx.fillStyle = "white";
        ctx.fillRect(x, y -this.metrics.ascent, this.metrics.w, this.metrics.h);

        ctx.fillStyle = "red";
      }

      ctx.font = this.style.toString(inside_formula);

      ctx.beginPath();
      ctx.rect(x, y +parseInt(1 +this.style.size/10), this.metrics.w, parseInt(1 +this.style.size/25) );
      ctx.fill();

      ctx.fillText(this.value, x, y);
    }

    /**
     * 
     */
    drawFormula(ctx) {
      for (let child_i of this.children) {
        inside_formula = true;
        child_i.draw(ctx);
      }
      
      // this.drawBorder(ctx, "blue");
    }

    /**
     * 
     */
    drawFraction(ctx) {
      ctx.lineWidth = 5;
      ctx.fillStyle = (this.style.color) ? ((this.style.color.getColor) ? this.style.color.getColor() : this.style.color) : externalColor;

      let hSeg = parseInt(1 +this.style.size/24);

      ctx.beginPath();
      ctx.rect(this.metrics.x, this.metrics.offsetY -parseInt(hSeg/2), this.metrics.w, hSeg);

      if (this.style.border) {
        let tmpStroke = ctx.strokeStyle;
        ctx.lineWidth = (this.style.border_size && parseInt(this.style.border_size)>0) ? parseInt(this.style.border_size) : 1 + parseInt(this.style.size/8);
        ctx.lineJoin = "round";
        ctx.miterLimit = 2;
        ctx.strokeStyle = this.style.border.getColor();
        ctx.stroke();
        ctx.strokeStyle = tmpStroke;
      }

      ctx.fill();

      this.children[0].draw(ctx);
      this.children[1].draw(ctx);

      // this.drawBorder(ctx, "blue");
    }

    /**
     * 
     */
    drawRadical(ctx) {
      ctx.fillStyle = (this.style.color) ? ((this.style.color.getColor) ? this.style.color.getColor() : this.style.color) : externalColor;

      if (this.style.border) {
        ctx.lineWidth = (this.style.border_size && parseInt(this.style.border_size)>0) ? parseInt(this.style.border_size) : 1 + parseInt(this.style.size/8);
        ctx.lineJoin = "round";
        ctx.miterLimit = 2;
        ctx.strokeStyle = this.style.border.getColor();
        ctx.lineWidth = (this.style.border_size && parseInt(this.style.border_size)>0) ? parseInt(this.style.border_size) : 1 + parseInt(this.style.size/8);
      }

      ctx.beginPath();
      ctx.rect(Math.floor(this.children[1].metrics.x+2)-0.5, this.radicalSign.y -0.5, this.children[1].metrics.w -1.5, parseInt(1+this.style.size/18));

      // draw the upper bar border
      if (this.style.border) {
        ctx.stroke()
      }

      ctx.save();
      ctx.lineWidth = ctx.lineWidth/Math.max(this.radicalSign.scaleX, this.radicalSign.scaleY);
      ctx.font = `1000px DJS_symbol`;
      ctx.translate(this.radicalSign.x, this.radicalSign.y);
      ctx.scale(this.radicalSign.scaleX, this.radicalSign.scaleY);
      if (this.style.border) {
        ctx.strokeText("√", -70, 800);
      }
      ctx.fillText("√", -70, 800);
      ctx.restore();

      // draw the upper bar fill
      ctx.fill();

      for (let child_i of this.children) {
        child_i.draw(ctx);
      }

      // this.drawBorder(ctx, "blue");
    }

    /**
     * 
     */
    drawSum(ctx) {
      ctx.fillStyle = (this.style.color) ? ((this.style.color.getColor) ? this.style.color.getColor() : this.style.color) : externalColor;

      ctx.font = `${this.sigmaSign.w*1.9}px DJS_symbol`;

      if (this.style.border) {
        ctx.lineWidth = (this.style.border_size && parseInt(this.style.border_size)>0) ? parseInt(this.style.border_size) : 1 + parseInt(this.style.size/8);
        ctx.lineJoin = "round";
        ctx.miterLimit = 2;
        ctx.strokeStyle = this.style.border.getColor();
        ctx.strokeText("Σ", this.sigmaSign.x, this.sigmaSign.y+this.sigmaSign.h);
      }

      ctx.fillText("Σ", this.sigmaSign.x, this.sigmaSign.y+this.sigmaSign.h);

      for (let child_i of this.children) {
        child_i.draw(ctx);
      }

      // this.drawBorder(ctx, "blue");
    }

    /**
     * 
     */
    drawIntegral(ctx) {
      ctx.fillStyle = (this.style.color) ? ((this.style.color.getColor) ? this.style.color.getColor() : this.style.color) : externalColor;

      ctx.font = `${this.sign.w*1.5}px DJS_symbol`;

      if (this.style.border) {
        ctx.lineWidth = (this.style.border_size && parseInt(this.style.border_size)>0) ? parseInt(this.style.border_size) : 1 + parseInt(this.style.size/8);
        ctx.lineJoin = "round";
        ctx.miterLimit = 2;
        ctx.strokeStyle = this.style.border.getColor();
        ctx.strokeText("∫", this.sign.x, this.sign.y+this.sign.h*3/4);
      }

      ctx.fillText("∫", this.sign.x, this.sign.y+this.sign.h*3/4);

      for (let child_i of this.children) {
        child_i.draw(ctx);
      }

      // this.drawBorder(ctx, "blue");
    }

    /**
     * 
     */
    drawProd(ctx) {
      ctx.fillStyle = (this.style.color) ? ((this.style.color.getColor) ? this.style.color.getColor() : this.style.color) : externalColor;

      ctx.font = `${this.piSign.w*1.5}px DJS_symbol`;

      if (this.style.border) {
        ctx.lineWidth = (this.style.border_size && parseInt(this.style.border_size)>0) ? parseInt(this.style.border_size) : 1 + parseInt(this.style.size/8);
        ctx.lineJoin = "round";
        ctx.miterLimit = 2;
        ctx.strokeStyle = this.style.border.getColor();
        ctx.strokeText("Π", this.piSign.x, this.piSign.y+this.piSign.h);
      }

      ctx.fillText("Π", this.piSign.x, this.piSign.y+this.piSign.h);

      for (let child_i of this.children) {
        child_i.draw(ctx);
      }
      
      // this.drawBorder(ctx, "blue");
    }

    /**
     * 
     */
    drawLimit(ctx) {
      for (let child_i of this.children) {
        child_i.draw(ctx);
      }

      ctx.fillStyle = (this.style.color) ? ((this.style.color.getColor) ? this.style.color.getColor() : this.style.color) : externalColor;

      if (this.style.border) {
        ctx.lineWidth = (this.style.border_size && parseInt(this.style.border_size)>0) ? parseInt(this.style.border_size) : 1 + parseInt(this.style.size/8);
        ctx.lineJoin = "round";
        ctx.miterLimit = 2;
        ctx.strokeStyle = this.style.border.getColor();
      }

      ctx.font = this.style.toString(true).replace("italic", "");

      if (this.style.border) {
        ctx.strokeText("lím", this.limitText.x, this.metrics.y);
      }
      ctx.fillText("lím", this.limitText.x, this.metrics.y);

      if ((this.children[1].metrics.h != 0)){
        if (this.style.border) {
          ctx.strokeText("→", this.limitArrow.x, this.limitArrow.y);
        }
        ctx.fillText("→", this.limitArrow.x, this.limitArrow.y);
      }

      // this.drawBorder(ctx, "blue");
    }

    /**
     * 
     */
    drawMatrix(ctx) {
      for (let child_i of this.children) {
        child_i.draw(ctx);
      }

      let w = parseInt(1.5 + this.style.size/25);
      let w_2 = w/2;
      ctx.lineWidth = w;
      ctx.strokeStyle = (this.style.color) ? ((this.style.color.getColor) ? this.style.color.getColor() : this.style.color) : externalColor;
      
      ctx.beginPath();

      if (this.matrix_type == 0) {
        ctx.moveTo(this.metrics.x +w_2 +1.5*this.metrics.marginX, this.metrics.y +w_2 -this.metrics.ascent);
        ctx.lineTo(this.metrics.x +w_2, this.metrics.y +w_2 -this.metrics.ascent);
        ctx.lineTo(this.metrics.x +w_2, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h);
        ctx.lineTo(this.metrics.x +w_2 +1.5*this.metrics.marginX, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h);

        ctx.moveTo(this.metrics.x +this.metrics.w -w_2 -1.5*this.metrics.marginX, this.metrics.y +w_2 -this.metrics.ascent);
        ctx.lineTo(this.metrics.x +this.metrics.w -w_2, this.metrics.y +w_2 -this.metrics.ascent);
        ctx.lineTo(this.metrics.x +this.metrics.w -w_2, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h);
        ctx.lineTo(this.metrics.x +this.metrics.w -w_2 -1.5*this.metrics.marginX, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h);
      }
      else if (this.matrix_type == 1) {
        ctx.moveTo(this.metrics.x +w_2 +2*this.metrics.marginX, this.metrics.y +w_2 -this.metrics.ascent);
        ctx.bezierCurveTo(
          this.metrics.x -w_2, this.metrics.y +w_2 -this.metrics.ascent,
          this.metrics.x -w_2, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h,
          this.metrics.x +w_2 +2*this.metrics.marginX, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h
        );

        ctx.moveTo(this.metrics.x +this.metrics.w -w_2 -2*this.metrics.marginX, this.metrics.y +w_2 -this.metrics.ascent);
        ctx.bezierCurveTo(
          this.metrics.x +this.metrics.w +w_2, this.metrics.y +w_2 -this.metrics.ascent,
          this.metrics.x +this.metrics.w +w_2, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h,
          this.metrics.x +this.metrics.w -w_2 -2*this.metrics.marginX, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h
        );
      }
      else if (this.matrix_type == 2) {
        let x1 = 3*this.metrics.marginX;
        let x2 = x1/2;
        ctx.moveTo(this.metrics.x +w_2 +x1, this.metrics.y +w_2 -this.metrics.ascent);
        ctx.bezierCurveTo(
          this.metrics.x +w_2 +x2, this.metrics.y +w_2 -this.metrics.ascent, 
          this.metrics.x +w_2 +x2, this.metrics.y +w_2 -this.metrics.ascent,
          this.metrics.x +w_2 +x2, this.metrics.y +w_2 -this.metrics.ascent +2*this.metrics.marginX
        );
        ctx.lineTo(this.metrics.x +w_2 +x2, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h/2 -5*this.metrics.marginX);
        ctx.bezierCurveTo(
          this.metrics.x +w_2 +x2, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h/2,
          this.metrics.x +w_2 +x2, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h/2,
          this.metrics.x +w_2, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h/2
        );
        ctx.bezierCurveTo(
          this.metrics.x +w_2 +x2, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h/2,
          this.metrics.x +w_2 +x2, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h/2,
          this.metrics.x +w_2 +x2, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h/2 +5*this.metrics.marginX
        );
        ctx.lineTo(this.metrics.x +w_2 +x2, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h -2*this.metrics.marginX);
        ctx.bezierCurveTo(
          this.metrics.x +w_2 +x2, this.metrics.y -w_2 -this.metrics.ascent +this.metrics.h,
          this.metrics.x +w_2 +x2, this.metrics.y -w_2 -this.metrics.ascent +this.metrics.h,
          this.metrics.x +w_2 +x1, this.metrics.y -w_2 -this.metrics.ascent +this.metrics.h
        );

        ctx.moveTo(this.metrics.x +this.metrics.w +w_2 -x1, this.metrics.y +w_2 -this.metrics.ascent);
        ctx.bezierCurveTo(
          this.metrics.x +this.metrics.w +w_2 -x2, this.metrics.y +w_2 -this.metrics.ascent, 
          this.metrics.x +this.metrics.w +w_2 -x2, this.metrics.y +w_2 -this.metrics.ascent,
          this.metrics.x +this.metrics.w +w_2 -x2, this.metrics.y +w_2 -this.metrics.ascent +2*this.metrics.marginX
        );
        ctx.lineTo(this.metrics.x +this.metrics.w +w_2 -x2, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h/2 -5*this.metrics.marginX);
        ctx.bezierCurveTo(
          this.metrics.x +this.metrics.w +w_2 -x2, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h/2,
          this.metrics.x +this.metrics.w +w_2 -x2, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h/2,
          this.metrics.x +this.metrics.w +w_2, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h/2
        );
        ctx.bezierCurveTo(
          this.metrics.x +this.metrics.w +w_2 -x2, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h/2,
          this.metrics.x +this.metrics.w +w_2 -x2, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h/2,
          this.metrics.x +this.metrics.w +w_2 -x2, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h/2 +5*this.metrics.marginX
        );
        ctx.lineTo(this.metrics.x +this.metrics.w +w_2 -x2, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h -2*this.metrics.marginX);
        ctx.bezierCurveTo(
          this.metrics.x +this.metrics.w +w_2 -x2, this.metrics.y -w_2 -this.metrics.ascent +this.metrics.h,
          this.metrics.x +this.metrics.w +w_2 -x2, this.metrics.y -w_2 -this.metrics.ascent +this.metrics.h,
          this.metrics.x +this.metrics.w +w_2 -x1, this.metrics.y -w_2 -this.metrics.ascent +this.metrics.h
        );
      }
      else if (this.matrix_type == 3) {
        ctx.moveTo(this.metrics.x +w_2, this.metrics.y +w_2 -this.metrics.ascent);
        ctx.lineTo(this.metrics.x +w_2, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h);

        ctx.moveTo(this.metrics.x +this.metrics.w -w_2, this.metrics.y +w_2 -this.metrics.ascent);
        ctx.lineTo(this.metrics.x +this.metrics.w -w_2, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h);
      }
      else if (this.matrix_type == 4) {
        ctx.moveTo(this.metrics.x +w_2, this.metrics.y +w_2 -this.metrics.ascent);
        ctx.lineTo(this.metrics.x +w_2, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h);

        ctx.moveTo(this.metrics.x +w_2 +1.25*this.metrics.marginX, this.metrics.y +w_2 -this.metrics.ascent);
        ctx.lineTo(this.metrics.x +w_2 +1.25*this.metrics.marginX, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h);

        ctx.moveTo(this.metrics.x +this.metrics.w -w_2, this.metrics.y +w_2 -this.metrics.ascent);
        ctx.lineTo(this.metrics.x +this.metrics.w -w_2, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h);

        ctx.moveTo(this.metrics.x +this.metrics.w -w_2 -1.25*this.metrics.marginX, this.metrics.y +w_2 -this.metrics.ascent);
        ctx.lineTo(this.metrics.x +this.metrics.w -w_2 -1.25*this.metrics.marginX, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h);
      }

      ctx.stroke();

      // this.drawBorder(ctx, "blue");
    }

    /**
     * 
     */
    drawDefparts(ctx) {
      for (let child_i of this.children) {
        child_i.draw(ctx);
      }

      let w = parseInt(1.5 + this.style.size/25);
      let w_2 = w/2;
      ctx.lineWidth = w;
      ctx.strokeStyle = (this.style.color) ? ((this.style.color.getColor) ? this.style.color.getColor() : this.style.color) : externalColor;
      ctx.beginPath();

      let x1 = 3*this.metrics.marginX;
      let x2 = x1/2;

      ctx.moveTo(this.metrics.x +w_2 +x1, this.metrics.y +w_2 -this.metrics.ascent);
      ctx.bezierCurveTo(
        this.metrics.x +w_2 +x2, this.metrics.y +w_2 -this.metrics.ascent, 
        this.metrics.x +w_2 +x2, this.metrics.y +w_2 -this.metrics.ascent,
        this.metrics.x +w_2 +x2, this.metrics.y +w_2 -this.metrics.ascent +2*this.metrics.marginX
      );
      ctx.lineTo(this.metrics.x +w_2 +x2, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h/2 -5*this.metrics.marginX);
      ctx.bezierCurveTo(
        this.metrics.x +w_2 +x2, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h/2,
        this.metrics.x +w_2 +x2, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h/2,
        this.metrics.x +w_2, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h/2
      );
      ctx.bezierCurveTo(
        this.metrics.x +w_2 +x2, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h/2,
        this.metrics.x +w_2 +x2, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h/2,
        this.metrics.x +w_2 +x2, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h/2 +5*this.metrics.marginX
      );
      ctx.lineTo(this.metrics.x +w_2 +x2, this.metrics.y +w_2 -this.metrics.ascent +this.metrics.h -2*this.metrics.marginX);
      ctx.bezierCurveTo(
        this.metrics.x +w_2 +x2, this.metrics.y -w_2 -this.metrics.ascent +this.metrics.h,
        this.metrics.x +w_2 +x2, this.metrics.y -w_2 -this.metrics.ascent +this.metrics.h,
        this.metrics.x +w_2 +x1, this.metrics.y -w_2 -this.metrics.ascent +this.metrics.h
      );
      
      ctx.stroke();

      // this.drawBorder(ctx, "blue");
    }

    /**
     * 
     */
    drawGenericBlock(ctx) {
      for (let child_i of this.children) {
        child_i.draw(ctx);
      }

      // this.drawBorder(ctx, "blue");
    }

    /**
     * 
     */
    drawComponentNumCtrl(ctx) {
      this.componentNumCtrl.expresion = this.evaluator.parser.parse(`(${this.metrics.x},${this.metrics.y-this.metrics.ascent},${this.componentNumCtrl.w},${this.componentNumCtrl.h})`);
      if ( (this.componentNumCtrl) && (this.componentNumCtrl.parent) && (this.componentNumCtrl.parent.readyApp) ) {
        this.componentNumCtrl.update(true);
      }
    }
    /**
     * 
     */
    drawComponentSpace(ctx) {
      this.componentSpace.xExpr = this.evaluator.parser.parse(""+this.metrics.x);
      this.componentSpace.yExpr = this.evaluator.parser.parse(""+(this.metrics.y-this.metrics.ascent));
      if ( (this.componentSpace) && (this.componentSpace.parent) && (this.componentSpace.parent.readyApp) ) {
        this.componentSpace.update(true);
      }
    }

    /**
     * 
     */
    drawBorderSpecial(ctx, color) {
      ctx.beginPath();
      ctx.setLineDash([1,2]);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.rect(parseInt(this.metrics.x) +0.5, parseInt(this.metrics.y -this.metrics.ascent) +0.5, this.metrics.w, this.metrics.h);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    /**
     * 
     */
    toRTF() {
      let fontTable = [];
      let colorTable = [];

      let children_i;
      let output = "";

      this.mergeTextNodes();

      for (let i=0, l=this.children.length; i<l; i++) {
        children_i = this.children[i];

        if (children_i.nodeType == "textLineBlock") {
          output += children_i.toRTFAux(fontTable, colorTable) + (((l>1)&&(i<l-1))? "\\par" : "");
        }
      }

      let fontTableStr = "{\\fonttbl";
      for (let i=0, l=fontTable.length; i<l; i++) {
        fontTableStr += "\\f" + i + "\\fcharset0 " + fontTable[i] + ";";
      }
      fontTableStr += "}";

      let colorTableStr = "";
      if (colorTable.length > 0) {
        colorTableStr = "{\\colortbl";
        for (let i=0, l=colorTable.length; i<l; i++) {
          colorTableStr += colorTable[i];
        }
        colorTableStr += "}";
      }

      output = "{\\rtf1\\uc0" + fontTableStr + colorTableStr + output + "}";

      return output;
    }

    /**
     * 
     */
    toRTFAux(fontTable, colorTable) {
      let lastFontFamily;
      let lastFontSize;
      let lastColor = null;

      let output = "";
      let open;
      let close;
      let tmpFontFamily;
      let tmpFontSize;
      let tmpColor;

      let tmpRTF;

      for (let children_i of this.children) {
        open = close = "";

        tmpFontFamily = this.addToFontTable(children_i.style.family, fontTable);
        tmpFontSize = children_i.style.size;
        tmpColor = this.addToColorTable(children_i.style.color, colorTable);

        if ((tmpColor === null) && (colorTable.length > 0)) {
          tmpColor = this.addToColorTable(externalColor, colorTable);
        }

        if (tmpColor !== lastColor) {
          open += "\\cf" + tmpColor;
          lastColor = tmpColor;
        }

        if (tmpFontFamily !== lastFontFamily) {
          open += "\\f" + tmpFontFamily;
          lastFontFamily = tmpFontFamily;
        }
        if (tmpFontSize !== lastFontSize) {
          open += "\\fs" + (tmpFontSize*2);
          lastFontSize = tmpFontSize;
        }

        if (children_i.style.italic) {
          open += "\\i";
          close = "\\i0" + close;
        }
        if (children_i.style.bold) {
          open += "\\b";
          close = "\\b0" + close;
        }
        if (children_i.style.underline) {
          open += "\\ul";
          close = "\\ulnone" + close;
        }
        if (children_i.style.overline) {
          open += "\\ol";
          close = "\\olnone" + close;
        }

        if (children_i.nodeType == "text") {
          children_i.value = children_i.value.replace(/\\?([{}])/g, '\\$1');;

          if (open !== "") {
            tmpRTF = open + " " + children_i.value + close;
          }
          else {
            if ((output !== "") && (output.charAt(output.length-1) !== "}")) {
              tmpRTF = " " + children_i.value;
            }
            else {
              tmpRTF = children_i.value;
            }
          }

          output += tmpRTF;
        }
        else if (children_i.nodeType == "formula") {
          output += "{\\*\\mjaformula" + children_i.formulaToRTF(lastFontFamily, lastFontSize, lastColor, fontTable, colorTable) + "}";
        }

        else if (children_i.nodeType == "componentSpace") {
          output += "{\\*\\component\\Space " + children_i.value + "}";
        }
        else if (children_i.nodeType == "componentNumCtrl") {
          output += "{\\*\\component\\NumCtrl " + children_i.value + "}";
        }
      }

      return output;
    }

    /**
     * 
     */
    formulaToRTF(lastFontFamily, lastFontSize, lastColor, fontTable, colorTable) {
      let output = "";
      let open;
      let close;
      let tmpFontFamily;
      let tmpColor;

      for (let children_i of this.children) {
        open = close = "";

        tmpFontFamily = this.addToFontTable(children_i.style.family, fontTable);
        tmpColor = this.addToColorTable(children_i.style.color, colorTable);

        if ((tmpColor === null) && (colorTable.length > 0)) {
          tmpColor = this.addToColorTable(externalColor, colorTable);
        }

        if (tmpFontFamily !== lastFontFamily) {
          open += "\\f" + tmpFontFamily;
          lastFontFamily = tmpFontFamily;
        }
        if (tmpColor !== lastColor) {
          open += "\\cf" + tmpColor;

          // change the lastColor value if the node is not a text node with empty text
          if ((children_i.nodeType !== "text") || ((children_i.nodeType === "text") && (children_i.value !== ""))) {
            lastColor = tmpColor;
          }
        }

        if (children_i.style.italic) {
          open += "\\i";
          close = "\\i0" + close;
        }
        if (children_i.style.bold) {
          open += "\\b";
          close = "\\b0" + close;
        }
        if (children_i.style.underline) {
          open += "\\ul";
          close = "\\ulnone" + close;
        }
        if (children_i.style.overline) {
          open += "\\ol";
          close = "\\olnone" + close;
        }

        if ((children_i.nodeType == "text") && (children_i.value !== "")) {
          children_i.value = children_i.value.replace(/\\?([{}])/g, '\\$1');

          if (open !== "") {
            tmpRTF = open + " " + children_i.value + close;
          }
          else {
            if (output.charAt(output.length-1) !== "}") {
              tmpRTF = " " + children_i.value;
            }
            else {
              tmpRTF = children_i.value;
            }
          }

          output += tmpRTF;
        }
        else if (children_i.nodeType == "dynamicText") {
          children_i.value = (children_i.value === "") ? " " : children_i.value;
          output += open + "{\\expr" + " " + children_i.value + "\\decimals " + (children_i.decimals || 2) + "\\fixed" + ((children_i.fixed) ? 1 : 0) + "}" + close;
        }
        else if ( [ "fraction", "radical", "index", "radicand", "sum", "integral", "prod", "limit", "from", "to", "what", "element" ].includes(children_i.nodeType) ) {
          output += "{\\" + children_i.nodeType + children_i.formulaToRTF(lastFontFamily, lastFontSize, lastColor, fontTable, colorTable) + "}";
        }
        else if (children_i.nodeType == "numerator") {
          output += "{\\num" + children_i.formulaToRTF(lastFontFamily, lastFontSize, lastColor, fontTable, colorTable) + "}";
        }
        else if (children_i.nodeType == "denominator") {
          output += "{\\den" + children_i.formulaToRTF(lastFontFamily, lastFontSize, lastColor, fontTable, colorTable) + "}";
        }
        else if (children_i.nodeType == "superIndex") {
          output += "{\\supix" + children_i.formulaToRTF(lastFontFamily, lastFontSize, lastColor, fontTable, colorTable) + "}";
        }
        else if (children_i.nodeType == "subIndex") {
          output += "{\\subix" + children_i.formulaToRTF(lastFontFamily, lastFontSize, lastColor, fontTable, colorTable) + "}";
        }
        else if (children_i.nodeType == "matrix") {
          output += "{\\matrix\\rows "+ (children_i.rows || 2) +"\\columns "+ (children_i.columns || 2) + children_i.formulaToRTF(lastFontFamily, lastFontSize, lastColor, fontTable, colorTable) + "}";
        }
        else if (children_i.nodeType == "defparts") {
          output += "{\\defparts\\parts "+ (children_i.parts || 2) + children_i.formulaToRTF(lastFontFamily, lastFontSize, lastColor, fontTable, colorTable) + "}";
        }
        
  // console.log(children_i.nodeType, children_i, open + children_i.value + close)
      }

      return output;
    }

    /**
     * 
     */
    addToFontTable(fontType, fontTable) {
      let family;

      if ((/times/i).test(fontType)) {
        family = "Times New Roman";
      }
      else if ((/courier/i).test(fontType)) {
        family = "Courier New";
      }
      else if ((/arial/i).test(fontType)) {
        family = "Arial";
      }

      let indexFamily = fontTable.indexOf(family);
      if (indexFamily === -1) {
        indexFamily = fontTable.length;
        fontTable.push(family);
      }

      return indexFamily;
    }

    /**
     * 
     */
    addToColorTable(textColor, colorTable) {
      if (textColor) {
        let color = "\\red"   + parseInt(textColor.slice(1, 3), 16) +
                    "\\green" + parseInt(textColor.slice(3, 5), 16) +
                    "\\blue"  + parseInt(textColor.slice(5, 7), 16) + ";";

        let colorIndex = colorTable.indexOf(color);
        if (colorIndex == -1) {
          colorIndex = colorTable.length;
          colorTable.push(color);
        }
    
        return colorIndex;
      }
      return null;
    }

    /**
     * 
     */
    mergeTextNodes() {
      let deleteChild = [];
      let lastNode = null;

      for (let child of this.children) {
        if (child.nodeType == "text") {
          if ( (lastNode !== null) && (lastNode.nodeType == "text") && (lastNode.style.equals(child.style)) ) {
            child.value = lastNode.value + child.value;
            deleteChild.push(lastNode);
          }
        }
        else {
          child.mergeTextNodes();
        }
        lastNode = child;
      }

      for (let child of deleteChild) {
        this.removeChild(child);
      }
    }
  }

  /**
   * 
   */
  function partialSum(array, index) {
    let result = 0;
    for (let i=0; i<index; i++) {
      result += array[i];
    }
    return result;
  }


  let fontMetrics = {
    "sansserif" : {
      ascent: 1854,
      descent: -434,
      lineGap: 67,
      capHeight: 1409,
      xHeight: 1082,
      unitsPerEm: 2048
    },
    "serif" : {
      ascent: 1825,
      descent: -443,
      lineGap: 87,
      capHeight: 1341,
      xHeight: 940,
      unitsPerEm: 2048
    },
    "monospace" : {
      ascent: 1705,
      descent: -615,
      lineGap: 0,
      capHeight: 1349,
      xHeight: 1082,
      unitsPerEm: 2048
    }
  };

  // https://www.freetype.org/freetype2/docs/glyphs/glyphs-3.html/

  function getFontMetrics(font) {
    let result = { ascent:0, descent:0, h:0, w:0, x:0, y:0, offsetX:0, offsetY:0, marginX:0, marginY:0, paddingX:0, paddingY:0 };

    if (font.trim() == "") {
      return result;
    }

    let fontSize = parseInt( font.match(/[\d\.]+px/)[0] );
    let fontName = font.includes("sansserif") ? "sansserif" : (font.includes("serif") ? "serif" : "monospace");
    let fontFactor = fontSize / fontMetrics[fontName].unitsPerEm;

    result.ascent  = Math.ceil( (fontMetrics[fontName].ascent+25) * fontFactor );
    result.descent = Math.ceil( Math.abs( (fontMetrics[fontName].descent-25) * fontFactor ) );
    result.h = result.ascent + result.descent;

    return result;
  }

  descartesJS.TextNode = TextNode;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let tokens;
  let tokenValue;
  let pos;
  let blockNumber;
  let currentChar;
  let nextChar;
  let insideControlWord;
  let lastTokenType;
  let tmpMatch;
  let tmpText;
  let spaceFlag;

  const replacements = {
    "\&gt;": ">",
    "\&lt;": "<",
    "\&quote;": "''",
    "\&squot;": "'",
    "\\rquote ": "'",
    "\\endash ": "-",
    "\n": " ",
    "\r": ""
  };
  const regex = /\&gt;|\&lt;|\&quote;|\&squot;|\\rquote |\\endash |\n|\r|\\uc\d+ ?/g;

  class RTFTokenizer {
    /**
     * A rtf tokenizer
     */
    constructor() { };

    /**
     * Get a rtf parse tree from an input
     * @param {String} input the rtf text to tokenize
     */
    tokenize(input) {
      if (input) {
        input = input.replace(regex, (match) => {
          return replacements[match] || "";
        });
      }
      else {
        return [];
      }

      tokens = [];
      tokenValue = "";
      pos = blockNumber = 0;
      nextChar = input[0];
      insideControlWord = false;
      lastTokenType = "text";

      while (pos < input.length) {
        currentChar = nextChar;
        nextChar = input[pos+1];

        // outside a controlWord, maybe a text or init of the input
        if (!insideControlWord) {
          // found a controlWord
          if (currentChar == "\\") {
            insideControlWord = true;

            // save a text node if read
            if (tokenValue != "") {
              lastTokenType = "text";
              tokens.push({ type: lastTokenType, value: tokenValue });
              tokenValue = "";
            }
          }
          // open block
          else if ( (currentChar == "{") || (currentChar == "}") ) {
            if (currentChar == "{") {
              blockNumber++;
            }

            // save a text node if read
            if (tokenValue != "") {
              tokens.push({ type: "text", value: tokenValue });
              tokenValue = "";
            }

            lastTokenType = (currentChar == "{") ? "openBlock" : "closeBlock";
            tokens.push({ type: lastTokenType, value: blockNumber });

            if (currentChar == "}") {
              blockNumber--;
            }
          }
          // control word
          else {
            tokenValue += currentChar;
          }
        }

        // inside a controlWord
        else {
          if ((["\\", "{", "}", " ", ";"]).includes(nextChar)) {
            insideControlWord = false;
            tokenValue += currentChar;

            // if the controlWord has a space
            spaceFlag = (nextChar == " ");
            if (spaceFlag) {
              pos++;
              nextChar = input[pos+1];
            }

            // controlWord of the form \'##
            tmpMatch = tokenValue.match(/^\'([0-9a-f]{2})/);
            if (tmpMatch) {
              tmpText = "";
              if (lastTokenType == "text") {
                tmpText = tokens.pop().value;
              }

              tmpText += String.fromCharCode(parseInt(tmpMatch[1], 16)) + tokenValue.slice(3);

              tokenValue = tmpText;
            }
            else {
              // controlWord of the form \u###
              tmpMatch = tokenValue.match(/^u[0-9]+/);
              if (tmpMatch) {
                tmpText = "";
                if (lastTokenType == "text") {
                  tmpText = tokens.pop().value;
                }

                tmpText += String.fromCharCode(tmpMatch[0].slice(1));

                tokenValue = tmpText;
              }
              // generic controlWord
              else {
                // escaped characters
                if ((tokenValue == "{") || (tokenValue == "}") || (currentChar == "\\")) {
                  lastTokenType = "text";
                  tokens.push({ type: lastTokenType, value: tokenValue +((spaceFlag)? " " : "") });
                }
                else {
                  lastTokenType = "controlWord";
                  tokens.push({ type: lastTokenType, value: tokenValue });
                }

                tokenValue = "";
              }
            }
          }
          // escaped characters
          else if ((["{", "}", "\\"]).includes(currentChar)) {
            insideControlWord = false;
            lastTokenType = "text";
            tokens.push({ type: lastTokenType, value: currentChar });
          }
          else {
            tokenValue += currentChar;
          }
        }

        pos++;
      }

      // if the last text token is not added
      if (tokenValue !== "") {
        tokens.push({ type: "text", value: tokenValue })
      }

      return tokens;
    }
  }

  descartesJS.RTFTokenizer = RTFTokenizer;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let tokens;
  let token_value;
  let token_type;
  let fontTable;
  let openBlockIndex;
  let tempI;
  let colorTable;
  let colorTableIndex;
  let r;
  let g;
  let b;
  let newNode;
  let lastNode;
  let lastDynamicNode;
  let lastMatrixNode;
  let lastPartsNode;
  let descartesFormula;
  let dynamicText;
  let setDecimals;
  let setType;
  let setRows;
  let setColumns;
  let setParts;
  let styleStack;
  let styleStackTop;
  let blockNum;
  let formulaBlock;
  let formulaStack;
  let descartesComponentNumCtrl;
  let descartesComponentSpace;
  let descartesHyperLink;
  let rootNode;
  let textContent;
  let tempVariable;
  let tmpStyle;

  const formula_array = ["fraction", "radicand", "radical", "what", "sum", "integral", "limit", "index", "to", "from"];
  const subformula_array = ["num", "den", "subix", "supix"];

  const style_array = ["b", "b0", "i", "i0", "ul", "ulnone", "ol", "olnone"];

  class RTFParser {
    /**
     * Descartes RTF parser
     */
    constructor() {
      this.tokenizer = new descartesJS.RTFTokenizer();
    }

    /**
     * Parse a string and get a rtf parse tree
     * @param {String} input the input string to parse
     * @param {RTFNode} return a parse tree corresponding to the rtf input
     */
    parse(input, evaluator) {
// console.log(input);
      tokens = this.tokenizer.tokenize(input);
      fontTable = {};
      tempI = 2;
// console.log(tokens);

      // build the font block
      if ( (tokens[0].type == "openBlock") && (tokens[1].value == "fonttbl") ) {
        openBlockIndex = tokens[0].value;

        while ( ((tokens[tempI].type != "closeBlock") && (tokens[tempI].value != openBlockIndex)) ) {
          fontTable[tokens[tempI].value] = (tokens[tempI+2].value).slice(0, -1);
          tempI += 3;
        }

        tempI++;
      }

      colorTable = {};
      colorTableIndex = 0;

      // build the color block
      if ( (tokens[tempI].type == "openBlock") && (tokens[tempI+1].value == "colortbl") ) {
        openBlockIndex = tokens[tempI++].value;

        tempI++;

        while ( ((tokens[tempI].type != "closeBlock") && (tokens[tempI].value != openBlockIndex)) ) {
          // \red###\green###\blue###;
          r = descartesJS.toHexStr(tokens[tempI++].value.slice(3));
          g = descartesJS.toHexStr(tokens[tempI++].value.slice(5));
          b = descartesJS.toHexStr(tokens[tempI++].value.slice(4));

          // colors separator
          if (tokens[tempI].value == ";") {
            tempI++;
          }

          // #rrggbb
          colorTable[colorTableIndex++] = `#${r}${g}${b}`;
        }

        tempI++;
      }

      lastDynamicNode = lastMatrixNode = lastPartsNode = null;
      descartesFormula = dynamicText = setDecimals = setType = setRows = setColumns = setParts = descartesComponentNumCtrl = descartesComponentSpace = descartesHyperLink = false;
      styleStack = [ new descartesJS.TextStyle() ];
      styleStackTop = styleStack[0];

      blockNum = formulaBlock = -1;
      formulaStack = [];

      // initial nodes
      newNode = rootNode = new descartesJS.TextNode("", "textBlock", styleStackTop, evaluator); // root
      lastNode = new descartesJS.TextNode("", "textLineBlock", styleStackTop, evaluator); // first line
      newNode.addChild(lastNode);
      rootNode.stableWidth = true;
      rootNode.hasFormula = false;

      // build the nodes
      for (let i=tempI, l=tokens.length; i<l; i++) {
        token_value = tokens[i].value;
        token_type = tokens[i].type;

        ////////////////////////////////////////////////////
        // controlWord elements
        ////////////////////////////////////////////////////
        if (token_type == "controlWord") {
          // font type
          if (fontTable[token_value]) {
            styleStackTop.set({
              family: fontTable[token_value]
            });
          }

          // font size
          else if (token_value.startsWith("fs")) {
            styleStackTop.set({
              size: parseInt(token_value.slice(2)/2)
            });
          }

          // "b", "b0", "i", "i0", "ul", "ulnone", "ol", "olnone"
          else if (style_array.includes(token_value)) {
            // init bold text OR end bold text
            if ( token_value.startsWith("b") ) {
              tempVariable = { bold: (token_value == "b") };
            }

            // init italic text OR end italic text
            else if ( token_value.startsWith("i") ) {
              tempVariable = { italic: (token_value == "i") };
            }

            // init underline text OR end underline text
            else if ( token_value.startsWith("ul") ) {
              tempVariable = { underline: (token_value == "ul") };
            }

            // init overline text OR end overline text
            else if ( token_value.startsWith("ol") )  {
              tempVariable = { overline: (token_value == "ol") };
            }

            styleStackTop.set(tempVariable);

            if (formulaStack.length > 0) {
              formulaStack[formulaStack.length-1].style.set(tempVariable);
            }
          }

          // color text
          else if (token_value.startsWith("cf")) {
            styleStackTop.set({
              color: colorTable[parseInt(token_value.slice(2))]
            });
            if (formulaStack.length > 0) {
              formulaStack[formulaStack.length-1].style.color = styleStackTop.color;
            }
          }

          // a new line
          else if (token_value == "par") {
            newNode = new descartesJS.TextNode("", "textLineBlock", styleStackTop.clone(), evaluator);

            // find a textBlock to add the new line
            if (lastNode.nodeType != "textBlock") {
              lastNode = lastNode.parent;

              while (lastNode.nodeType != "textBlock") {
                lastNode = lastNode.parent;
              }
            }

            lastNode.addChild(newNode);
            lastNode = newNode;
          }

          // descartes formula
          else if (token_value == "mjaformula") {
            rootNode.hasFormula = descartesFormula = true;
            formulaBlock = blockNum;

            newNode = new descartesJS.TextNode("", "formula", styleStackTop.clone(), evaluator);
            lastNode.addChild(newNode);
            lastNode = newNode;

            formulaStack[formulaStack.length-1] = newNode;
          }

          // fraction, sum, integral and limit | root index | limits of sum and integral
          // ["fraction", "radicand", "radical", "what", "sum", "integral", "limit", "index", "to", "from"]
          else if ( (formula_array).includes(token_value) ) {
            tmpStyle = formulaStack[formulaStack.length-2].style.clone();

            // the size of the font can not be less than 8 in the index
            if (token_value == "index") {
              tmpStyle.size = Math.max( parseInt(tmpStyle.size - tmpStyle.size*0.5), 8 );
            }
            // the size of the font can not be less than 8 in the to and from
            else if ( (token_value == "to") || (token_value == "from") ) {
              tmpStyle.size = Math.max( parseInt(tmpStyle.size - tmpStyle.size*0.2), 8 );
            }

            newNode = new descartesJS.TextNode("", token_value, tmpStyle, evaluator);

            // add the new node to the element previous to the top, because the top contains the new element to add
            formulaStack[formulaStack.length-2].addChild(newNode);

            // the new element is the stack top
            formulaStack[formulaStack.length-1] = newNode;
          }


          // numerator or denominator of a fraction | subIndex or superIndex
          // ["num", "den", "subix", "supix"]
          else if ( (subformula_array).includes(token_value) ) {
            tmpStyle = formulaStack[formulaStack.length-2].style.clone();

            if ( (token_value == "num") || (token_value == "den") ) {
              // the size of the font can not be less than 8
              tmpStyle.size = Math.max( Math.round(tmpStyle.size - tmpStyle.size*0.1), 8 );
              tempVariable = (token_value == "num") ? "numerator" : "denominator";
              newNode = new descartesJS.TextNode("", tempVariable, tmpStyle, evaluator);
            }
            // subix OR supix
            else {
              // the size of the font can not be less than 8
              tmpStyle.size = Math.max( Math.floor(tmpStyle.size - tmpStyle.size*0.33), 8 );
              tempVariable = (token_value == "subix") ? "subIndex" : "superIndex";
              newNode = new descartesJS.TextNode("", tempVariable, tmpStyle, evaluator);
              newNode.originalStyle = formulaStack[formulaStack.length-2].style.clone();
            }

            // add the new node to the element previous to the top, because the top contains the new element to add
            formulaStack[formulaStack.length-2].addChild(newNode);

            // the new element is the stack top
            formulaStack[formulaStack.length-1] = newNode;
          }

          // defparts, a matrix or an element
          else if ( (token_value == "defparts") || (token_value == "matrix") || (token_value == "element") ) {
            tmpStyle = formulaStack[formulaStack.length-2].style.clone();

            newNode = new descartesJS.TextNode("", token_value, tmpStyle, evaluator);

            // add the new node to the element previous to the top, because the top contains the new element to add
            formulaStack[formulaStack.length-2].addChild(newNode);

            // the new element is the stack top
            formulaStack[formulaStack.length-1] = newNode;

            if (token_value == "defparts") {
              lastPartsNode = newNode;
            }
            else if (token_value == "matrix") {
              lastMatrixNode = newNode;
              lastMatrixNode.matrix_type = 0;
            }
          }

          // number of parts
          else if (token_value == "parts") {
            setParts = true;
          }

          // 
          else if (token_value == "type") {
            setType = true;
          }

          // number of rows
          else if (token_value == "rows") {
            setRows = true;
          }

          // number of columns
          else if (token_value == "columns") {
            setColumns = true;
          }

          // dynamic text
          else if (token_value == "expr") {
            rootNode.stableWidth = false;
            dynamicText = true;
          }

          // number of decimals in the text
          else if (token_value == "decimals") {
            setDecimals = true;
          }

          // fixed representation activated OR deactivated (fixed0 OR fixed1)
          else if ( token_value.startsWith("fixed") ) {
            lastDynamicNode.fixed = (token_value == "fixed1");
          }

          // a component
          else if (token_value == "component") { }

          // a control component
          else if (token_value == "NumCtrl") {
            descartesComponentNumCtrl = true;
          }

          // a space component
          else if (token_value == "Space") {
            descartesComponentSpace = true;
          }

          // hyperlink
          else if (token_value == "hyperlink") {
            descartesHyperLink = true;
          }
        }

        ////////////////////////////////////////////////////
        // text elements
        ////////////////////////////////////////////////////
        if (token_type == "text") {
          // set the number of parts
          if (setParts) {
            lastPartsNode.parts = parseInt(token_value);
            setParts = false;
          }

          //
          else if (setType) {
            lastMatrixNode.matrix_type = parseInt(token_value);
            setType = false;
          }

          // set the number of rows
          else if (setRows) {
            lastMatrixNode.rows = parseInt(token_value);
            setRows = false;
          }

          // set the number of columns
          else if (setColumns) {
            lastMatrixNode.columns = parseInt(token_value);
            setColumns = false;
          }

          // set the number of decimals
          else if (setDecimals) {
            lastDynamicNode.decimals = evaluator.parser.parse(""+token_value);
            setDecimals = false;
          }

          // hyperlink content
          else if (descartesHyperLink) {
            textContent = ((token_value).split("|"))[0];
            tmpStyle = styleStackTop.clone();

            newNode = new descartesJS.TextNode(textContent, "hyperlink", tmpStyle, evaluator);
            newNode.URL = ((token_value).split("|"))[1];

            if (lastNode.nodeType != "textLineBlock") {
              lastNode = lastNode.parent;

              while (lastNode.nodeType != "textLineBlock") {
                lastNode = lastNode.parent;
              }
            }

            lastNode.addChild(newNode);

            descartesHyperLink = false;
          }

          // a control component content
          else if (descartesComponentNumCtrl) {
            newNode = new descartesJS.TextNode(token_value, "componentNumCtrl", styleStackTop.clone(), evaluator);

            lastNode.addChild(newNode);

            descartesComponentNumCtrl = false;
          }

          // a space component content
          else if (descartesComponentSpace) {
            newNode = new descartesJS.TextNode(token_value, "componentSpace", styleStackTop.clone(), evaluator);

            lastNode.addChild(newNode);

            descartesComponentSpace = false;
          }

          // dynamic text content
          else if (dynamicText) {
            tmpStyle = formulaStack[formulaStack.length-2].style.clone();

            textContent = evaluator.parser.parse(token_value);

            newNode = new descartesJS.TextNode(textContent, "dynamicText", tmpStyle, evaluator);

            // add the new node to the element previous to the top, because the top contains the new element to add
            formulaStack[formulaStack.length-2].addChild(newNode);

            // the new element is the stack top
            formulaStack[formulaStack.length-1] = newNode;

            // save the reference to the last dynamic node, to assign the number of decimals and the fixed representation
            lastDynamicNode = newNode;

            dynamicText = false;
          }

          // no formula text
          else if ((!dynamicText) && (!descartesFormula)) {
            textContent = token_value;

            newNode = new descartesJS.TextNode(textContent, "text", styleStackTop.clone(), evaluator);

            if (lastNode.nodeType != "textLineBlock") {
              lastNode = lastNode.parent;

              while (lastNode.nodeType != "textLineBlock") {
                lastNode = lastNode.parent;
              }
            }

            lastNode.addChild(newNode);
          }

          // formula text
          else if ((!dynamicText) && (descartesFormula)) {
            textContent = token_value;

            newNode = new descartesJS.TextNode(textContent, "text", formulaStack[formulaStack.length-1].style.clone(), evaluator);

            // add the new node to the top of the formulas stack
            formulaStack[formulaStack.length-1].addChild(newNode);
          }
        }

        ////////////////////////////////////////////////////
        // other elements
        ////////////////////////////////////////////////////

        // init a rtf block, expression or formula
        else if (token_type == "openBlock") {
          blockNum = token_value;

          styleStackTop = styleStackTop.clone();
          styleStack.push(styleStackTop);

          formulaStack.push(null);
        }

        // close a rtf block, expression or formulas
        else if (token_type == "closeBlock") {
          if (token_value == formulaBlock) {
            formulaBlock = -1;
            descartesFormula = false;
            lastNode = lastNode.parent;
          }

          styleStack.pop();
          styleStackTop = styleStack[styleStack.length-1];

          formulaStack.pop();
        }

        // unknown elements
        else {
//         console.log("Desconocido ", token_value, token_type);
        }
      }

      return rootNode.normalize();
    }
  }

  descartesJS.RTFParser = new RTFParser();
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let parent;
  let evaluator;
  let parser;
  let newH;
  let newW;
  let parentH;
  let parentW;
  let temp;
  let OxExpr;
  let OyExpr;

  class Space {
    /**
     * Descartes space
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the graphic
     */
    constructor(parent, values) {
      this.parent = parent;
      evaluator = this.evaluator = parent.evaluator;
      parser = evaluator.parser;

      this.id = this.imageSrc = this.x_axis = this.y_axis = this.cID = "";
      this.type = "2D";

      this.xExpr = this.yExpr = parser.parse("0");

      this.w = parseInt(parent.container.width);
      this.h = parseInt(parent.container.height);

      this.drawif = parser.parse("1");

      this.fixed = this.text = this.numbers = this.sensitive_to_mouse_movements = false;

      this.scale = 48;

      this.Ox = this.Oy = this.mouse_x = this.mouse_y = this.border_width = this.border_radius = 0;

      this.image = new Image();
      this.image.onload = function() {
        this.ready = 1;
      }

      this.bg_display = "topleft";

      this.background = new descartesJS.Color("ffffff");
      this.net = new descartesJS.Color("b8c4c8");
      this.net10 = new descartesJS.Color("889498");
      this.axes = new descartesJS.Color("405860");
      this.border_color = new descartesJS.Color("000000");

      this.ctrs = [];
      this.graphicsCtr = [];
      this.graphics = [];
      this.backGraphics = [];

      this.zIndex = parent.zIndex;

      this.plecaHeight = parent.plecaHeight || 0;
      this.displaceRegionNorth = parent.displaceRegionNorth || 0;
      this.displaceRegionWest  = parent.displaceRegionWest  || 0;

      // assign the values to replace the defaults values of the object
      Object.assign(this, values);

      this.initSpace();
    }

    /**
     * Init the values of the space
     */
    initSpace() {
      ({evaluator, parent} = this);

      if (!this.resizable) {
        this.displaceRegionNorth = parent.displaceRegionNorth || 0;
        this.displaceRegionSouth = parent.displaceRegionSouth || 0;
        this.displaceRegionEast = parent.displaceRegionEast || 0;
        this.displaceRegionWest = parent.displaceRegionWest || 0;
        parentW = parseInt(parent.container.width);
        parentH = parseInt(parent.container.height);

        // dimensions in percentages
        if (this.wExpr != undefined) {
          this.w = parseInt(parentW - this.displaceRegionWest - this.displaceRegionEast)*parseFloat(this.wExpr)/100;
        }
        if (this.hExpr != undefined) {
          this.h = parseInt(parentH - this.displaceRegionNorth - this.displaceRegionSouth)*parseFloat(this.hExpr)/100;
        }

        // get the x and y position
        if (this.xPercentExpr != undefined) {
          this.xExpr = evaluator.parser.parse(""+(parseInt(parentW - this.displaceRegionWest - this.displaceRegionEast)*parseFloat(this.xPercentExpr)/100));
        }
        if (this.yPercentExpr != undefined) {
          this.yExpr = evaluator.parser.parse(""+(parseInt(parentH - this.displaceRegionNorth - this.displaceRegionSouth)*parseFloat(this.yPercentExpr)/100));
        }

        this.x = evaluator.eval(this.xExpr) + this.displaceRegionWest;
        this.y = evaluator.eval(this.yExpr) + this.plecaHeight + this.displaceRegionNorth;

        // if the container exist then modify it's x and y position
        if (this.container) {
          this.container.style.left = this.x + "px";
          this.container.style.top  = this.y + "px";
        }

        if (this.y >= 0) {
          newH = parentH - this.y;
          this.h = Math.min(this.h, newH);
        } 
        else {
          newH = this.h + this.y;
          this.h = (newH >= parentH) ? parentH : newH;
        }

        if (this.x >= 0) {
          newW = parentW - this.x;
          this.w = Math.min(this.w, newW);
        } 
        else {
          newW = this.w + this.x;
          this.w = (newW >= parentW) ? parentW : newW;
        }
      }

      // if the space has a background image then get the image from the parent
      if ( (this.imageSrc != "") || !(/vacio.gif$/i).test(this.imageSrc.trim()) ) {
        this.image = parent.getImage(this.imageSrc);
      }

      // Ox
      if (this.OxExpr) {
        OxExpr = this.OxExpr;

        // if specified with a percentage
        if (OxExpr.endsWith("%")) {
          this.Ox = this.w*parseFloat(OxExpr)/100;
        }
        // if not specified with a percentage
        else {
          temp = parseFloat(OxExpr);

          // whether to convert the value to a number the values ​​are different
          if (temp != OxExpr) {
            temp = 0;
          }
          this.Ox = temp;
        }
      }

      // Oy
      if (this.OyExpr) {
        OyExpr = this.OyExpr;

        // if specified with a percentage
        if (OyExpr.endsWith("%")) {
          this.Oy = this.h*parseFloat(OyExpr)/100;
        }
        // if not specified with a percentage
        else {
          temp = parseFloat(OyExpr);

          // whether to convert the value to a number the values ​​are different
          if (temp != OyExpr) {
            temp = 0;
          }
          this.Oy = temp;
        }
      }

      // register the space variables
      let tmpStr = this.id + ".";
      evaluator.setVariable(tmpStr + "_w", this.w);
      evaluator.setVariable(tmpStr + "_h", this.h);
      evaluator.setVariable(tmpStr + "escala", evaluator.getVariable(tmpStr + "escala") || this.scale);
      evaluator.setVariable(tmpStr + "Ox", evaluator.getVariable(tmpStr + "Ox") || this.Ox);
      evaluator.setVariable(tmpStr + "Oy", evaluator.getVariable(tmpStr + "Oy") || this.Oy);
      evaluator.setVariable(tmpStr + "mouse_x", 0);
      evaluator.setVariable(tmpStr + "mouse_y", 0);
      evaluator.setVariable(tmpStr + "mouse_pressed", 0);
      evaluator.setVariable(tmpStr + "mouse_clicked", 0);
      evaluator.setVariable(tmpStr + "clic_izquierdo", 0);

      this.w_2 = this.w/2;
      this.h_2 = this.h/2;

      // register the download function
      evaluator.setFunction(tmpStr + "download_image", (filename) => {
        evaluator.functions["_SaveSpace_"](filename, this.canvas.toDataURL("image/png"));
      });
    }

    /**
     * Add a control to the list of controls of the space
     * @param {Control} ctr is the control to add
     */
    addCtr(ctr) {
      if (ctr.type == "GraphicControl") {
        this.graphicsCtr.push(ctr);
      }
      else {
        this.ctrs.push(ctr);
      }
    }

    /**
     * Add a graphic to the list of graphics of the space
     * @param {Graphic} gra is the graphic to add
     */
    addGraph(gra, is3D) {
      // add only graphs with the type of the space
      if ( ((this.type == "2D") && is3D) || ((this.type == "3D") && !is3D) ) {
        return;
      }

      if ((gra.background) && (this.type != "3D")) {
        this.backGraphics.push(gra);
      }
      else {
        this.graphics.push(gra);
      }
    }

    /**
     * Calculate the position relative to the X axis
     * @param {Number} x ths position
     * @return {Number} return the position relative to the X axis
     */
    getRelativeX(x) {
      return (Math.trunc(x) - this.w_2 - this.Ox)/this.scale;
    }

    /**
     * Calculate the position relative to the Y axis
     * @param {Number} y ths position
     * @return {Number} return the position relative to the Y axis
     */
    getRelativeY(y) {
      return (-Math.trunc(y) + this.h_2 + this.Oy)/this.scale;
    }

    /**
     * Calculate the position absolute respect to the canvas coordinate system
     * @param {Number} x ths position
     * @return {Number} return the position absolute to the X axis
     */
    getAbsoluteX(x) {
      return x*this.scale + this.w_2 + this.Ox;
    }

    /**
     * Calculate the position absolute respect to the canvas coordinate system
     * @param {Number} y ths position
     * @return {Number} return the position absolute to the Y axis
     */
    getAbsoluteY(y) {
      return -y*this.scale + this.h_2 + this.Oy;
    }

    /**
     * Helper function to calculate the distance between two pointers position
     * @param {PointerEvent} p1 
     * @param {PointerEvent} p2 
     */
    getDistance(p1, p2) {
      let dx = p1.clientX - p2.clientX;
      let dy = p1.clientY - p2.clientY;
      return Math.sqrt(dx * dx + dy * dy);
    }

    /**
     * Change the click to 0
     */
    clearClick() {
      this.evaluator.setVariable(this.mclickedStr, 0);
      this.evaluator.setVariable(this.mclickIzqStr, 0);
    }

    /**
     * 
     */
    destroy() {
      this.activePointers?.clear();
      this.ctrs = [];
      this.graphicsCtr = [];
      this.graphics = [];
      this.backGraphics = [];
      this.canvas = this.ctx = null;
    }


    /**
     * 
     */
    addEvents() {
      const self = this;
      self.activePointers = new Map();
      self.initialPinchDistance = self.whichBtn = null;
      self.disp = { x:0, y:0 };  
  
      self.canvas.addEventListener("pointerdown", onPointerDown);

      // add the motion listener to the canvas if it sensitive to mouse movements
      if (self.sensitive_to_mouse_movements) {
        self.canvas.addEventListener("pointermove", onSensitiveToMouseMovements);
      }
      
      // function to force the lost of focus
      function forceInteractionEnd() {
        // if no previous click then don't do anything
        if (self.click == 0) {
          return;
        }

        // reinit variables
        self.click = 0;
        self.evaluator.setVariable(self.mpressedStr, 0);
        self.evaluator.setVariable(self.mclickedStr, 1);
        self.evaluator.setVariable(self.mclickIzqStr, 1);
  
        // clean the active pointers
        self.activePointers.clear();
        
        // reinit the zoom state
        self.initialPinchDistance = self.whichBtn = self.posZoom = self.posZoomNew = null;
  
        // remove the event listeners
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
        window.removeEventListener("pointercancel", onPointerUp);
  
        // update the scene
        self.parent.update();
      }
  
      /**
       * @param {Event} evt
       * @private
       */
      function onPointerDown(evt) {
        // prevent default behavior
        descartesJS.preventDefault(evt);

        // remove the focus of the controls and clear click in other spaces
        window.focus();
        document.activeElement.blur();
        self.parent.clearClick();
        self.parent.deactivateControls();

        // add the active pointer to the map
        self.activePointers.set(evt.pointerId, evt);

        // add listeners to move an release
        window.addEventListener("pointermove", onPointerMove);
        window.addEventListener("pointerup", onPointerUp);
        window.addEventListener("pointercancel", onPointerUp);

        // only one pointer (init of a click or touch)
        if (self.activePointers.size == 1) {
          self.click = 1;
          self.whichBtn = descartesJS.whichBtn(evt);
  
          if (self.whichBtn == "R") {
            self.posZoom = descartesJS.getCursorPosition(evt, self.container).y;
            self.posZoomNew = self.posZoom;

            if (!self.fixed) {
              self.tempScale = self.scale;
            }
          } 
          else if (self.whichBtn == "L") {
            self.evaluator.setVariable(self.mpressedStr, 1);
            self.evaluator.setVariable(self.mclickedStr, 0);
            self.evaluator.setVariable(self.mclickIzqStr, 0);
  
            self._dragStart(evt);

            updateMouseVariables(evt);
          }
        }
        // two pointer events then is a pinch gesture
        else if (self.activePointers.size == 2) {
          let pointers = Array.from(self.activePointers.values());
          self.initialPinchDistance = self.getDistance(pointers[0], pointers[1]);
          self.tempScale = self.scale;
        }
      }

      /**
       * @param {Event} evt
       * @private
       */
      function onPointerMove(evt) {
        descartesJS.preventDefault(evt);
  
        // update the moving pointer
        if (self.activePointers.has(evt.pointerId)) {
          self.activePointers.set(evt.pointerId, evt);
        }

        // move with only one pointer
        if (self.activePointers.size == 1) {
          if ((self.whichBtn == "R") && (!self.fixed)) {
            // right click zoom
            handleRightClickZoom(evt);
          }
          else if (self.whichBtn == "L") {
            // drag (2D) or rotation (3D)
            if (!self.fixed) {
              self._dragMove(evt);
            }
            updateMouseVariables(evt);
          }
        }
        // pinch for zoom
        else if ((self.activePointers.size == 2) && (!self.fixed)) {
          let pointers = Array.from(self.activePointers.values());
  
          if (self.initialPinchDistance > 0) {
            self.evaluator.setVariable(self.scaleStr, self.tempScale * ((self.getDistance(pointers[0], pointers[1])) / self.initialPinchDistance));
            self.parent.update();
          }
        }
      }

      /**
       * @param {Event} evt
       * @private
       */
      function onPointerUp(evt) {
        descartesJS.preventDefault(evt);

        // finish the click
        self.click = 0;
        self.evaluator.setVariable(self.mpressedStr, 0);
        self.evaluator.setVariable(self.mclickedStr, 1);
        self.evaluator.setVariable(self.mclickIzqStr, 1);
  
        // right click without drag then show external space
        if ((self.whichBtn == "R") && (self.posZoom == self.posZoomNew) && (descartesJS.showConfig)) {
          self.parent.externalSpace.show();
        }
  
        // release the pointer from the map
        self.activePointers.delete(evt.pointerId);
  
        // if the zero pointers remove listeners
        if (self.activePointers.size == 0) {
          window.removeEventListener("pointermove", onPointerMove);
          window.removeEventListener("pointerup", onPointerUp);
          window.removeEventListener("pointercancel", onPointerUp);
          self.whichBtn = null;
        }
        // from 2 to 1 pointer, reset pinch
        else if (self.activePointers.size < 2) {
          self.initialPinchDistance = null;
        }
  
        self.parent.update();
      }

      /**
       * update mouse position
       */
      function updateMouseVariables(evt) {
        self.posAnte = descartesJS.getCursorPosition(evt, self.container);
        self.mouse_x = self.getRelativeX(self.posAnte.x);
        self.mouse_y = self.getRelativeY(self.posAnte.y);

        self.evaluator.setVariable(self.mxStr, self.mouse_x);
        self.evaluator.setVariable(self.myStr, self.mouse_y);

        self.clearClick();
        self.parent.update();
      }
      
      // scale change with right click
      function handleRightClickZoom(evt) {
        self.posZoomNew = descartesJS.getCursorPosition(evt, self.container).y;
        self.evaluator.setVariable(self.scaleStr, self.tempScale + (self.tempScale / 45) * ((self.posZoom - self.posZoomNew) / 10));
        self.parent.update();
      }
  
      // sensitive to mouse movements checked, only execute when no click detected
      function onSensitiveToMouseMovements(evt) {
        if (self.click == 0) {
          updateMouseVariables(evt);
        }
      }
  
      //
      window.addEventListener("blur", forceInteractionEnd);
      document.body.addEventListener("mouseleave", forceInteractionEnd);
    }
  }

  descartesJS.Space = Space;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  class SpaceExternal {
    /**
     * Descartes 2D space
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the graphic
     */
    constructor(parent) {
      this.parent = parent;

      this.width = 228;
      this.vSpace = 25;

      // create the principal container
      this.container = descartesJS.newHTML("div", {
        style : `box-sizing:border-box;border-style:ridge;border-width:5px;border-color:gray;box-shadow:#000 0 0 25px 5px;overflow-y:scroll;overflow-x:hidden;position:fixed;left:0;top:0;z-index:10000;background-color:#63b4fb;width:${this.width +27}px;height:460px;`,
      });

      this.movable = descartesJS.newHTML("div", {
        style : `position:absolute;left:0;top:0;width:${this.width +27}px;height:${this.vSpace}px;line-height:${this.vSpace}px;background-color:#ddd;cursor:move;padding-left:75px;font-family:${descartesJS.sansserif_font};font-size:18px;touch-action:none;`,
      });
      this.movable.innerHTML = "DescartesJS";
      this.container.appendChild(this.movable);

      this.ctrs = [];
    }

    init() {
      document.body.appendChild(this.container);

      let parser = this.parent.evaluator.parser;
      let fontSizeDefaultButtons = parser.parse("15");
      let region = "external";
      let isEnglish = (this.language == "english");
      
      this.numCtr = this.ctrs.length;

      this.ctrs.forEach((ctr, i) => {
        ctr.expresion = parser.parse(`(0,${this.vSpace + 23 + (i * 35)},${this.width},35)`);
        ctr.update();
      });

      // create the credits button
      let btnAbout = new descartesJS.Button(this.parent, { 
        region: region,
        name: (isEnglish) ? "about" : "créditos",
        font_size: fontSizeDefaultButtons,
        expresion: parser.parse(`(0,${this.vSpace},${this.width/2},25)`)
      });
      btnAbout.actionExec = { execute: descartesJS.showAbout };
      btnAbout.update();

      // create the configuration button
      let btnConfig = new descartesJS.Button(this.parent, { 
        region: region,
        name: "config",
        font_size: fontSizeDefaultButtons,
        action: "config",
        expresion: parser.parse(`(${this.width/2},${this.vSpace},${this.width/2},25)`)
      });
      btnConfig.update();

      // create the init button
      let btnInit = new descartesJS.Button(this.parent, { 
        region: region,
        name: (isEnglish) ? "init" : "inicio",
        font_size: fontSizeDefaultButtons,
        action: "init",
        expresion: parser.parse(`(0,${this.vSpace + 23 + (this.numCtr*35)},${this.width/2},25)`)
      });
      btnInit.update();

      // create the clear button
      let btnClear = new descartesJS.Button(this.parent, { 
        region: region,
        name: (isEnglish) ? "clear" : "limpiar",
        font_size: fontSizeDefaultButtons,
        action: "clear",
        expresion: parser.parse(`(${this.width/2},${this.vSpace + 23 + (this.numCtr*35)},${this.width/2},25)`)
      });
      btnClear.update();

      // create the clear button
      let btnClose = new descartesJS.Button(this.parent, { 
        region: region,
        name: (isEnglish) ? "close" : "cerrar",
        font_size: fontSizeDefaultButtons,
        expresion: parser.parse(`(${this.width/4},${this.vSpace + 46 + (this.numCtr*35)},${this.width/2},25)`)
      });
      btnClose.update();
      btnClose.btn.addEventListener("click", () => {
        this.hide();
      });

      this.setPositionAndSize();

      const self = this;
      // add the events for the movement
      /**
       * function that is executed when the pointer is moved
       */
      function onPointerMove(evt) {
        self.newPos = descartesJS.getCursorPosition(evt, document.body);
        self.container.style.left = self.initialPosition.x + (self.newPos.x - self.oldPos.x)*descartesJS.cssScale + "px";
        self.container.style.top  = self.initialPosition.y + (self.newPos.y - self.oldPos.y)*descartesJS.cssScale + "px";
      }

      /**
       * function that is executed when the pointer is lifted
       */
      function onPointerUp(evt) {
        descartesJS.preventDefault(evt);
        self.movable.releasePointerCapture(evt.pointerId);
        self.movable.removeEventListener("pointermove", onPointerMove);
        self.movable.removeEventListener("pointerup", onPointerUp);
      }

      /**
       * function that is executed when the pointer is pressed
       */
      function onPointerDown(evt) {
        descartesJS.preventDefault(evt);
        self.oldPos = descartesJS.getCursorPosition(evt, document.body);
        self.initialPosition = { x: self.container.offsetLeft, y: self.container.offsetTop };
        self.movable.setPointerCapture(evt.pointerId);
        self.movable.addEventListener("pointermove", onPointerMove);
        self.movable.addEventListener("pointerup", onPointerUp);
      }

      self.movable.addEventListener("pointerdown", onPointerDown);

      self.hide();
    }

    /**
     * Add a control to the list of controls of the space
     * @param {Control} ctr is the control to add
     */
    addCtr(ctr) {
      this.ctrs.push(ctr);
    }

    /**
     *
     */
    show() {
      this.setPositionAndSize();
      this.container.style.display = "block";
    }

    /**
     *
     */
    hide() {
      this.container.style.display = "none";
    }

    /**
     *
     */
    setPositionAndSize() {
      let newHeight = this.vSpace + (this.numCtr*35) + 81;
      let newHeightValue = newHeight;

      this.container.style.left = Math.max((parseInt(window.innerWidth - this.width)/2), 0) + "px";
      this.container.style.top  = "5px";

      // minimum space
      if (window.innerHeight < (this.vSpace + 75)) {
        newHeightValue = this.vSpace + 75;
      }
      else if (newHeight > (window.innerHeight - 10)) {
        newHeightValue = window.innerHeight - 10;
      }

      this.container.style.height = newHeightValue + "px";
    }
  }

  descartesJS.SpaceExternal = SpaceExternal;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  const PI2 = Math.PI*2;
  const MIN_SCALE = 0.000001;
  const MAX_SCALE = 1000000;
  const POINT_FIVE = 0.5;
  const axisFont = "Italic 16px " + descartesJS.math_font;
  const mouseTextFont = "12px " + descartesJS.monospace_font;

  let evaluator;
  let ctx;

  let changeX;
  let changeY;
  let tmp_scale;
  let tmp_X;
  let tmp_Y;
  let tmp_Ox;
  let tmp_Oy;

  let rsc;
  let dec;
  let wh_temp;

  let w;
  let h;
  let x;
  let y;
  let Ox;
  let Oy;
  let x1;
  let x2;
  let y1;
  let y2;
  let xPos;
  let yPos;
  let precision;

  let coordTxt_X;
  let coordTxt_Y;
  let coordTxt;
  let coordTxtW;
  let mouseX;
  let mouseY;
  let posX;
  let posY;
  let posNext;

  let wModExpr;
  let hModExpr;

  class Space2D extends descartesJS.Space {
    /**
     * Descartes 2D space
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the graphic
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);

      this.ratio = parent.ratio;

      let border_str = `${(this.border_width>0)?"border:"+this.border_width+"px solid "+this.border_color.getColor()+";" : ""}${this.border_radius?"border-radius:"+this.border_radius+"px;":""}`;

      // create the canvas
      this.canvas = descartesJS.newHTML("canvas", {
        id     : this.id + "_canvas",
        class  : "DescartesSpace2DCanvas",
        width  : (this.w * this.ratio) + "px",
        height : (this.h * this.ratio) + "px", // por alguna razón extraña esto hace que algunas escenas no funcionen en el iPad
        style  : border_str,
      });

      this.backCanvas = descartesJS.newHTML("canvas", {
        id     : this.id + "_background",
        width  : (this.w * this.ratio) + "px",
        height : (this.h * this.ratio) + "px", // por alguna razón extraña esto hace que algunas escenas no funcionen en el iPad
        style  : border_str,
      });

      this.canvas.style.zIndex = this.zIndex;

      // get context
      this.ctx = this.canvas.getContext("2d");
      this.backCtx = this.backCanvas.getContext("2d");
      this.ctx.imageSmoothingEnabled = this.backCtx.imageSmoothingEnabled = false;
      this.ctx.textRendering = this.backCtx.textRendering = "optimizeSpeed";
      this.canvas.ratio = this.backCanvas.ratio = this.ratio;

      let ctrContainerStyle = `position:absolute;left:0;top:0;z-index:${this.zIndex};`;

      // create a graphic control container
      this.graphicControlContainer = descartesJS.newHTML("div", {
        id    : this.id + "_graphicControls",
        style : ctrContainerStyle,
      });

      // create a control container
      this.numCtrContainer = descartesJS.newHTML("div", {
        id    : this.id + "_numericalControls",
        style : ctrContainerStyle,
      });

      // create the principal container
      this.container = descartesJS.newHTML("div", {
        id    : this.id,
        class : "DescartesSpace2DContainer",
        style : `z-index:${this.zIndex};${this.border_radius?"border-radius:"+this.border_radius+"px;":""}`,
      });

      // add the elements to the container
      this.container.appendChild(this.backCanvas);
      this.container.appendChild(this.canvas);
      this.container.appendChild(this.graphicControlContainer);
      this.container.appendChild(this.numCtrContainer);

      parent.container.insertBefore(this.container, parent.loader);

      // variable to expose the image of the space
      let id_name = this.id + ".image";
      parent.images[id_name] = this.canvas;
      parent.images[id_name].ready = 1;
      parent.images[id_name].complete = parent.images[id_name].canvas = true;
      parent.evaluator.setVariable(id_name, id_name);

      // variable to expose the image of the background space
      let id_back = this.id + ".back";
      parent.images[id_back] = this.backCanvas;
      parent.images[id_back].ready = 1;
      parent.images[id_back].complete = parent.images[id_back].canvas = true;
      parent.evaluator.setVariable(id_back, id_back);

      let tmpStr = this.id + ".";
      this.OxStr    = tmpStr + "Ox";
      this.OyStr    = tmpStr + "Oy";
      this.scaleStr = tmpStr + "escala";
      this.wStr     = tmpStr + "_w";
      this.hStr     = tmpStr + "_h";
      this.mxStr    = tmpStr + "mouse_x";
      this.myStr    = tmpStr + "mouse_y";
      this.mpressedStr  = tmpStr + "mouse_pressed";
      this.mclickedStr  = tmpStr + "mouse_clicked";
      this.mclickIzqStr = tmpStr + "clic_izquierdo";
      this.refreshStr   = tmpStr + "_refresh_back_";

      this.click = 0;

      if (this.resizable) {
        this.wModExpr = parent.evaluator.parser.parse(this.wModExpr);
        this.hModExpr = parent.evaluator.parser.parse(this.hModExpr);
      }

      // register the mouse and touch events
      if (this.id != "descartesJS_stage") {
        this.addEvents();
      }

      parent.evaluator.setVariable(this.refreshStr, 1);
    }

    /**
     * Init the space
     */
    init() {
      // call the init of the parent
      this.initSpace();

      // update the size of the canvas if has some regions
      if (this.canvas) {
        this.old_w = this.w;
        this.old_h = this.h;
        this.canvas.width  = this.backCanvas.width  = this.w * this.ratio;
        this.canvas.height = this.backCanvas.height = this.h * this.ratio;
        this.canvas.style.width  = this.backCanvas.style.width  = this.container.style.width  = this.w + "px";
        this.canvas.style.height = this.backCanvas.style.height = this.container.style.height = this.h + "px";
      }
    }

    /**
     * Update the space
     * @param {Boolean} firstTime condition if is the first time in draw the space
     */
    update(firstTime) {
      evaluator = this.evaluator;

      // prevents the change of the width and height from an external change
      if (!this.resizable) {
        evaluator.setVariable(this.wStr, this.w);
        evaluator.setVariable(this.hStr, this.h);
      }
      // change in the space size
      else {
        wModExpr = evaluator.eval(this.wModExpr);
        hModExpr = evaluator.eval(this.hModExpr);
        
        if ((this.old_w != wModExpr) || (this.old_h != hModExpr)) {
          this.w = wModExpr;
          this.h = hModExpr;
          this.w_2 = this.w/2;
          this.h_2 = this.h/2;
          evaluator.setVariable(this.wStr, this.w);
          evaluator.setVariable(this.hStr, this.h);
          this.old_w = this.w;
          this.old_h = this.h;
          this.canvas.width  = this.backCanvas.width  = this.w * this.ratio;
          this.canvas.height = this.backCanvas.height = this.h * this.ratio;
          this.canvas.style.width  = this.backCanvas.style.width  = this.container.style.width  = this.w + "px";
          this.canvas.style.height = this.backCanvas.style.height = this.container.style.height = this.h + "px";

          firstTime = true;

          // force a redraw in the background space, when the size change and the space is hidden
          this.backCtx.setTransform(this.ratio, 0, 0, this.ratio, 0, 0);
          this.drawBackground();
        }
      }
      //////////////////////////////////////////////////////////////////////////////////

      // check the draw if condition
      this.drawIfValue = evaluator.eval(this.drawif) > 0;

      // draw the space
      if (this.drawIfValue) {
        tmp_X = evaluator.eval(this.xExpr) + this.displaceRegionWest;
        tmp_Y = evaluator.eval(this.yExpr) + this.parent.plecaHeight + this.displaceRegionNorth;
        changeX = (this.x !== tmp_X);
        changeY = (this.y !== tmp_Y);
        tmp_scale = evaluator.getVariable(this.scaleStr);
        tmp_Ox = evaluator.getVariable(this.OxStr);
        tmp_Oy = evaluator.getVariable(this.OyStr);

        // check if the space has change
        this.spaceChange = firstTime ||
                           changeX ||
                           changeY ||
                           (this.drawBefore !== this.drawIfValue) ||
                           (this.Ox !== tmp_Ox) ||
                           (this.Oy !== tmp_Oy) ||
                           (this.scale !== tmp_scale) ||
                           (this.backColor !== this.background.getColor());

        if (changeX) {
          this.x = tmp_X;
        }
        if (changeY) {
          this.y = tmp_Y;
        }

        // prevent the origin gets infinity values
        this.Ox = Number.isFinite(tmp_Ox) ? tmp_Ox : 0;
        this.Oy = Number.isFinite(tmp_Oy) ? tmp_Oy : 0;
        
        // check if the scale is not below the lower limit or not above the upper limit
        this.scale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, tmp_scale));
        evaluator.setVariable(this.scaleStr, this.scale);

        this.drawBefore = this.drawIfValue;

        // if some property change then adjust the container style
        if ((changeX) || (changeY)) {
          this.container.style.left = this.x + "px";
          this.container.style.top  = this.y + "px";
        }

        this.container.style.display = "block";

        // draw the trace
        this.drawTrace = (!this.spaceChange) && (((!this.fixed)&&(!this.click)) || (this.fixed));

        if (this.spaceChange) {
          this.backCtx.setTransform(this.ratio, 0, 0, this.ratio, 0, 0);
          this.drawBackground();
        }
        this.ctx.setTransform(this.ratio, 0, 0, this.ratio, 0, 0);
        this.draw();
      }
      // hide the space
      else {
        this.container.style.display = "none";
      }
    }

    /**
     * Draw the space background
     */
    drawBackground() {
      ctx = this.backCtx;

      // draw the background color
      ctx.clearRect(0, 0, this.backCanvas.width, this.backCanvas.height);

      ctx.fillStyle = this.backColor = this.background.getColor();
      ctx.fillRect(0, 0, this.backCanvas.width, this.backCanvas.height);

      // draw the background image if any
      if ( (this.image) && (this.image.src) && (this.image.ready) && (this.image.complete) ) {
        if (this.bg_display == "topleft") {
          ctx.drawImage(this.image, 0, 0);
        }
        else if (this.bg_display == "stretch") {
          ctx.drawImage(this.image, 0, 0, this.w, this.h);
        }
        else if (this.bg_display == "patch") {
          ctx.fillStyle = ctx.createPattern(this.image, "repeat");
          ctx.fillRect(0, 0, this.w, this.h);
        }
        else if (this.bg_display == "imgcenter") {
          ctx.drawImage(this.image, (this.w-this.image.width)/2, (this.h-this.image.height)/2);
        }
      }

      rsc = this.scale;
      dec = 0;
      wh_temp = Math.max(0, this.w+this.h);

      while (rsc > wh_temp) {
        rsc/=10;
        dec++;
      }
      while (rsc < (wh_temp/10)) {
        rsc*=10;
      }

      ctx.lineWidth = 1;

      // draw the big net
      if (this.net !== "") {
        ctx.strokeStyle = this.net.getColor();
        this.drawMarks(ctx, rsc/10, -1);
      }

      // draw the finest net
      if (this.net10) {
        ctx.strokeStyle = this.net10.getColor();
        this.drawMarks(ctx, rsc, -1);
      }

      // draw the axes
      if (this.axes) {
        ctx.strokeStyle = this.axes.getColor();

        ctx.beginPath();
        // x axis
        if (this.x_axis != "no") {
          yPos = Math.floor(this.h/2+this.Oy) + POINT_FIVE;
          ctx.moveTo(0, yPos);
          ctx.lineTo(this.w, yPos);
        }

        // y axis
        if (this.y_axis != "no") {
          xPos = Math.floor(this.w/2+this.Ox) + POINT_FIVE;
          ctx.moveTo(xPos, 0);
          ctx.lineTo(xPos, this.h);
        }

        ctx.lineWidth = 1.2;
        ctx.stroke();

        ctx.lineWidth = 1;
        this.drawMarks(ctx, rsc,    4, (this.x_axis == "no"), (this.y_axis == "no"));
        this.drawMarks(ctx, rsc/2,  2, (this.x_axis == "no"), (this.y_axis == "no"));
        this.drawMarks(ctx, rsc/10, 1, (this.x_axis == "no"), (this.y_axis == "no"));
      }

      // draw the axis names
      if ((this.x_axis !== "") || (this.y_axis !== "")) {
        ctx.fillStyle = (this.axes !== "") ? this.axes.getColor() : "#000";
        ctx.font = axisFont;
        ctx.textAlign = "right";
        ctx.textBaseline = "alphabetic";

        if (this.x_axis != "no") {
          ctx.fillText(this.x_axis, Math.floor(this.w)-2, Math.floor(this.h/2+this.Oy)+12);
        }
        if (this.y_axis != "no") {
          ctx.fillText(this.y_axis, Math.floor(this.w/2+this.Ox)-2, 12);
        }
      }

      // draw the axis numbers
      if ((this.numbers) && (this.axes != "")) {
        ctx.fillStyle = this.axes.getColor();
        ctx.font = axisFont;

        if (rsc > ((this.w+this.h)/2)) {
          this.drawNumbers(ctx, rsc/5, (rsc<=this.scale)?dec+1:dec);
        }
        else if (rsc > ((this.w+this.h)/4)) {
          this.drawNumbers(ctx, rsc/2, (rsc<=this.scale)?dec+1:dec);
        }
        else {
          this.drawNumbers(ctx, rsc, dec);
        }
      }

      // draw the background graphics
      for (let backGraphics_i of this.backGraphics) {
        backGraphics_i.draw();
      }
    }

    /**
     * Draw the space
     */
    draw() {
      ctx = this.ctx;

      // prevent the clearing of the space
      if (evaluator.getVariable(this.refreshStr)) {
        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      }

      // draw the no background graphics
      for (let thisGraphics_i of this.graphics) {
        if ((thisGraphics_i.trace) && (this.drawTrace)) {
          thisGraphics_i.drawTrace();
        }
        thisGraphics_i.draw();
      }

      // draw the graphic controls
      for (let graphicsCtr_i of this.graphicsCtr) {
        graphicsCtr_i.draw();
      }

      // draw the text showing the mouse position
      if ((this.text) && (this.click) && (this.whichBtn == "L")) {
        ctx.save();

        ctx.strokeStyle = ctx.fillStyle = this.text.getColor();
        ctx.lineWidth = 1;
        ctx.font = mouseTextFont;
        ctx.textAlign = "center";
        ctx.textBaseline = "alphabetic";

        precision = (this.scale <= 1) ? 0 : (Math.floor(Math.log10(this.scale)) + 1);

        coordTxt_X = (this.mouse_x).oToFixed(precision);
        coordTxt_Y = (this.mouse_y).oToFixed(precision);
        coordTxt = `(${coordTxt_X},${coordTxt_Y})`;

        coordTxtW = Math.floor(ctx.measureText(coordTxt).width/2);
        mouseX = this.getAbsoluteX(this.mouse_x);
        mouseY = this.getAbsoluteY(this.mouse_y);
        posX = Math.floor(mouseX);
        posY = Math.floor(mouseY-10);

        // prevents the mouse position text get out of the space
        posX = Math.max(coordTxtW, Math.min(this.w - coordTxtW, posX));
        // MOUSE_POS_TEXT_HEIGHT = 15
        posY = Math.max(15, Math.min(this.h, posY));

        ctx.fillText(coordTxt, posX, posY);

        ctx.beginPath();
        ctx.arc(mouseX, mouseY, 2.5, 0, PI2);
        ctx.stroke();
        ctx.restore();
      }
    }

    /**
     * Draw the axis marks in the space
     * @param {CanvasRenderingContext2D} ctx the rendering context to draw
     * @param {Number} rsc
     * @param {Number} sz
     */
    drawMarks(ctx, rsc, sz, ignoreX=false, ignoreY=false) {
      w = this.w;
      h = this.h;
      Ox = Math.floor(w/2+this.Ox);
      Oy = Math.floor(h/2+this.Oy);

      x1 = y1 = POINT_FIVE;
      x2 = w + POINT_FIVE;
      y2 = h + POINT_FIVE;

      if (sz >= 0) {
        x1 = Ox - sz + POINT_FIVE;
        x2 = Ox + sz + POINT_FIVE;
        y1 = Oy - sz + POINT_FIVE;
        y2 = Oy + sz + POINT_FIVE;
      }

      ctx.beginPath();

      // vertical marks (along X axis)
      if (!ignoreX) {
        for (let i = -Math.round(Ox / rsc); ; i++) {
          x = Ox + Math.round(i * rsc);
          if (x >= w) {
            break; // exit instruction
          }

          ctx.moveTo(x + POINT_FIVE, y1);
          ctx.lineTo(x + POINT_FIVE, y2);
        }
      }

      // horizontal marks (along Y axis)
      if (!ignoreY) {
        for (let i = -Math.round(Oy / rsc); ; i++) {
          y = Oy + Math.round(i * rsc);
          if (y >= h) {
            break; // exit instruction
          }

          ctx.moveTo(x1, y + POINT_FIVE);
          ctx.lineTo(x2, y + POINT_FIVE);
        }
      }

      ctx.stroke();
    }

    /**
     * Draw the axis numbers
     * @param {CanvasRenderingContext2D} ctx the rendering context to draw
     * @param {Number} rsc
     */
    drawNumbers(ctx, rsc) {
      w = this.w;
      h = this.h;

      Ox = Math.floor(w/2+this.Ox);
      Oy = Math.floor(h/2+this.Oy);

      // numbers along X axis
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";

      for (let i = -Math.round(Ox / rsc); ; i++) {
        x = Ox + Math.round(i * rsc);
        if (x >= w) {
          break; // exit instruction
        }

        ctx.fillText(parseFloat( (i*rsc/this.scale).oToFixed(4) ), x+1, Oy-2);
      }

      // numbers along Y axis
      ctx.textAlign = "start";
      ctx.textBaseline = "middle";

      for (let i = -Math.round(Oy / rsc); ; i++) {
        y = Oy + Math.round(i * rsc);
        if (y >= h) {
          break; // exit instruction
        }

        if (parseFloat( (-i*rsc/this.scale) ) !== 0) {
          ctx.fillText(parseFloat( (-i*rsc/this.scale).oToFixed(4) ), Ox+5, y);
        }
      }
    }

    /** 
     * 
     */
    destroy() {
      if (this.canvas) {
        this.canvas.width = this.canvas.height = 1;
      }
      if (this.backCanvas) {
        this.backCanvas.width = this.backCanvas.height = 1;
      }
      this.backCanvas = this.backCtx = null;
      super.destroy();
    }


    /**
     * start of a drag action
     */
    _dragStart(evt) {
      this.posAnte = descartesJS.getCursorPosition(evt, this.container);
    }

    /**
     * drag space
     */
    _dragMove(evt) {
      posNext = descartesJS.getCursorPosition(evt, this.container);

      this.evaluator.setVariable(this.OxStr, this.Ox - this.posAnte.x + posNext.x);
      this.evaluator.setVariable(this.OyStr, this.Oy - this.posAnte.y + posNext.y);

      this.posAnte = posNext;
    }
  }

  descartesJS.Space2D = Space2D;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  const minScale = 0.000001;
  const maxScale = 1000000;

  let evaluator;
  let parent;
  let thisGraphics_i;
  let thisGraphicsNext;
  let changeX;
  let changeY;
  let dispX;
  let dispY;

  let tmp_X;
  let tmp_Y;
  let tmp_Ox;
  let tmp_Oy;
  let tmp_ojo_X;
  let tmp_ojo_Y;
  let tmp_ojo_Z;
  let tmp_scale;

  let angle;
  let cosAngle;
  let sinAngle;
  let newV1;

  let r;
  let g;
  let b;
  let dl3;
  let intensity = [];
  let I;
  let c;
  let normal;
  let toEye;
  let aveDistanceToEye;
  let unitToEye;

  let r_rr;
  let N_rr;

  let observerSet;

  let auxVertex;

  class Space3D extends descartesJS.Space {
    /**
     * Descartes 3D space
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the graphic
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);

      this.ratio = parent.ratio;

      // create the canvas
      this.canvas = descartesJS.newHTML("canvas", {
        id     : this.id + "_canvas",
        width  : (this.w * this.ratio) + "px",
        height : (this.h * this.ratio) + "px", // por alguna razón extraña esto hace que algunas escenas no funcionen en el iPad
        class  : "DescartesSpace3DCanvas",
        style  : `${(this.border_width>0)?"border:"+this.border_width+"px solid "+this.border_color.getColor()+";" : ""}${this.border_radius?"border-radius:"+this.border_radius+"px;":""}`
      });

      this.canvas.style.zIndex = this.zIndex;

      // get context
      this.ctx = this.canvas.getContext("2d");
      this.ctx.imageSmoothingEnabled = false;
      this.canvas.ratio = this.ratio;

      // variable to expose the image of the space
      let id_name = this.id + ".image";
      parent.images[id_name] = this.canvas;
      parent.images[id_name].ready = 1;
      parent.images[id_name].complete = parent.images[id_name].canvas = true;
      parent.evaluator.setVariable(id_name, id_name);

      let ctrContainerStyle = `position:absolute;left:0;top:0;z-index:${this.zIndex};`;

      // create a graphic control container
      this.graphicControlContainer = descartesJS.newHTML("div", {
        id    : this.id + "_graphicControls",
        style : ctrContainerStyle,
      });

      // create a control container
      this.numCtrContainer = descartesJS.newHTML("div", {
        id    : this.id + "_numericalControls",
        style : ctrContainerStyle,
      });

      // create the principal container
      this.container = descartesJS.newHTML("div", {
        id    : this.id,
        class : "DescartesSpace3DContainer",
        style : `z-index:${this.zIndex};${this.border_radius?"border-radius:"+this.border_radius+"px;":""}`,
      });

      // add the elements to the container
      this.container.appendChild(this.canvas);
      this.container.appendChild(this.graphicControlContainer);
      this.container.appendChild(this.numCtrContainer);

      parent.container.insertBefore(this.container, parent.loader);

      this.eye = { x: 0, y: 0, z: 0 };

      this.lights = [ 
        { x: 50, y:  50, z:  70 },
        { x: 50, y: -50, z:  30 },
        { x: 20, y:   0, z: -80 },
        { x:  0, y:   0, z:  0  }
      ];
      for (let i=0, l=this.lights.length; i<l; i++) {
        this.lights[i] = descartesJS.normalize3D(this.lights[i]);
      }
      this.light3 = { x:0, y:0, z:0 };

      this.intensity = [0.4, 0.5, 0.3, 0];
      this.userIntensity = 0;
      this.dim = 1;
      this.tmpIntensity = [];

      let tmpStr = this.id + ".";
      this.OxStr        = tmpStr + "Ox";
      this.OyStr        = tmpStr + "Oy";
      this.scaleStr     = tmpStr + "escala";
      this.wStr         = tmpStr + "_w";
      this.hStr         = tmpStr + "_h";
      this.mxStr        = tmpStr + "mouse_x";
      this.myStr        = tmpStr + "mouse_y";
      this.mpressedStr  = tmpStr + "mouse_pressed";
      this.mclickedStr  = tmpStr + "mouse_clicked";
      this.mclickIzqStr = tmpStr + "clic_izquierdo";
      this.obsStr       = tmpStr + "observador";
      this.ojoXStr      = tmpStr + "Ojo.x";
      this.ojoYStr      = tmpStr + "Ojo.y";
      this.ojoZStr      = tmpStr + "Ojo.z";
      this.rotZStr      = tmpStr + "rot.z";
      this.rotYStr      = tmpStr + "rot.y";
      this.userIDimStr  = tmpStr + "userIlum.dim";
      this.userIIStr    = tmpStr + "userIlum.I";
      this.userIxStr    = tmpStr + "userIlum.x";
      this.userIyStr    = tmpStr + "userIlum.y";
      this.userIzStr    = tmpStr + "userIlum.z";

      // set the value to the rotation variables
      parent.evaluator.setVariable(this.rotZStr, 0);
      parent.evaluator.setVariable(this.rotYStr, 0);
      parent.evaluator.setVariable(this.userIDimStr, this.dim);
      parent.evaluator.setVariable(this.userIIStr, this.userIntensity);
      parent.evaluator.setVariable(this.userIxStr, 0);
      parent.evaluator.setVariable(this.userIyStr, 0);
      parent.evaluator.setVariable(this.userIzStr, 0);

      // function to calc the position of a external point
      auxVertex = new descartesJS.Primitive3D({
        V: [new descartesJS.Vec4D()],
        type: "vertex"
      },
      this);

      const self = this;
      parent.evaluator.setFunction(this.id + "._X3D2D_", function(x, y, z) {
        auxVertex.V[0].x = x;
        auxVertex.V[0].y = y;
        auxVertex.V[0].z = z;
        auxVertex.computeDepth(self);
        return auxVertex.projV[0].x;
      });
      parent.evaluator.setFunction(this.id + "._Y3D2D_", function(x, y, z) {
        auxVertex.V[0].x = x;
        auxVertex.V[0].y = y;
        auxVertex.V[0].z = z;
        auxVertex.computeDepth(self);
        return auxVertex.projV[0].y;
      });
      //

      if (this.resizable) {
        this.wModExpr = parent.evaluator.parser.parse(this.wModExpr);
        this.hModExpr = parent.evaluator.parser.parse(this.hModExpr);
      }

      // register the mouse and touch events
      this.addEvents();
    }

    /**
     * Init the space
     */
    init(checkObserver) {
      // call the init of the parent
      this.initSpace();

      // update the size of the canvas if has some regions
      if (this.canvas) {
        this.old_w = this.w;
        this.old_h = this.h;
        this.canvas.width  = this.w * this.ratio;
        this.canvas.height = this.h * this.ratio;
        this.canvas.style.width  = this.container.style.width  = this.w + "px";
        this.canvas.style.height = this.container.style.height = this.h + "px";
      };

      this.w_2 = this.w/2;
      this.h_2 = this.h/2;
      this.w_plus_h = this.w + this.h;

      this.oldMouse = {x: 0, y: 0};

      ////////////////////////////////////////////////////////////////////////////////////////////
      ////////////////////////////////////////////////////////////////////////////////////////////
      let rescale = (this.h/1080)*(40/this.scale);
      this.S = { 
        x: -20.6*rescale,
        y: 0,
        z: 0,
      };
      this.Ojo = {
        x: 3*this.w_2,
        y: 0,
        z: 0
      };
      this.evaluator.setVariable(this.ojoXStr, this.Ojo.x);
      this.evaluator.setVariable(this.ojoYStr, this.Ojo.y);
      this.evaluator.setVariable(this.ojoZStr, this.Ojo.z);
    }

    /**
     * Update the space
     * @param {Boolean} firstTime condition if is the first time in draw the space
     */
    update(firstTime) {
      ({evaluator, parent} = this);

      // prevents the change of the width and height from an external change
      evaluator.setVariable(this.wStr, this.w);
      evaluator.setVariable(this.hStr, this.h);

      // check the draw if condition
      this.drawIfValue = (evaluator.eval(this.drawif) > 0);

      if (this.drawIfValue) {
        //////////////////////////////////////////////////////////////////////////////////
        // change in the space size
        if (this.resizable) {
          wModExpr = this.evaluator.eval(this.wModExpr);
          hModExpr = this.evaluator.eval(this.hModExpr);

          if ((this.old_w != wModExpr) || (this.old_h != hModExpr)) {
            this.old_w = this.w = wModExpr;
            this.old_h = this.h = hModExpr;
            this.w_2 = this.w/2;
            this.h_2 = this.h/2;
            evaluator.setVariable(this.wStr, this.w);
            evaluator.setVariable(this.hStr, this.h);
            this.canvas.width  = this.w *this.ratio;
            this.canvas.height = this.h *this.ratio;
            this.canvas.style.width  = this.container.style.width  = this.w + "px";
            this.canvas.style.height = this.container.style.height = this.h + "px";

            firstTime = true;

            let rescale = (this.h/1080)*(40/this.scale);
            this.S = { 
              x: -20.6*rescale,
              y: 0,
              z: 0,
            };
            this.Ojo = {
              x: 3*this.w_2,
              y: 0,
              z: 0
            };
            this.evaluator.setVariable(this.ojoXStr, this.Ojo.x);
            this.evaluator.setVariable(this.ojoYStr, this.Ojo.y);
            this.evaluator.setVariable(this.ojoZStr, this.Ojo.z);
          }
        }
        //////////////////////////////////////////////////////////////////////////////////

        tmp_X = evaluator.eval(this.xExpr) + this.displaceRegionWest;
        tmp_Y = evaluator.eval(this.yExpr) + parent.plecaHeight + this.displaceRegionNorth;
        changeX = (this.x !== tmp_X);
        changeY = (this.y !== tmp_Y);
        tmp_Ox = evaluator.getVariable(this.OxStr);
        tmp_Oy = evaluator.getVariable(this.OyStr);
        tmp_ojo_X = evaluator.getVariable(this.ojoXStr);
        tmp_ojo_Y = evaluator.getVariable(this.ojoYStr);
        tmp_ojo_Z = evaluator.getVariable(this.ojoZStr);
        tmp_scale = evaluator.getVariable(this.scaleStr);

        // check if the space has change
        this.spaceChange = firstTime ||
                           changeX ||
                           changeY ||
                           (this.drawBefore !== this.drawIfValue) ||
                           (this.Ox !== tmp_Ox) ||
                           (this.Oy !== tmp_Oy) ||
                           (this.Ojo.x !== tmp_ojo_X) ||
                           (this.Ojo.y !== tmp_ojo_Y) ||
                           (this.Ojo.z !== tmp_ojo_Z) ||
                           (this.scale !== tmp_scale);

        if (changeX) {
          this.x = tmp_X;
        }
        if (changeY) {
          this.y = tmp_Y;
        }
        this.Ojo.x = tmp_ojo_X;
        this.Ojo.y = tmp_ojo_Y;
        this.Ojo.z = tmp_ojo_Z;

        // prevent the origin gets infinity values
        this.Ox = Number.isFinite(tmp_Ox) ? tmp_Ox : 0;
        this.Oy = Number.isFinite(tmp_Oy) ? tmp_Oy : 0;

        this.drawBefore = this.drawIfValue;

        if ((firstTime) || (this.observer == undefined)) {
          // check if the observer is the name of some control
          for (let ctr of this.parent.controls) {
            if (ctr.id == this.obsStr) {
              observerSet = true;
            }
          }

          if (observerSet) {
            this.observer = evaluator.getVariable(this.obsStr) || ((this.w_plus_h) * 2.5);
          }
          else {
            this.observer = (this.w_plus_h) * 2.5;
          }

          this.observer = Math.max(this.observer, 0.25*(this.w_plus_h));

          evaluator.setVariable(this.obsStr, this.observer);
        }

        // check if the scale is not below the lower limit or not above the upper limit
        this.scale = Math.max(minScale, Math.min(maxScale, tmp_scale));
        evaluator.setVariable(this.scaleStr, this.scale);

        // if some property change then adjust the container style
        if ((changeX) || (changeY)) {
          this.container.style.left = this.x + "px";
          this.container.style.top  = this.y + "px";
        }

        this.container.style.display = "block";

        this.dim = evaluator.getVariable(this.userIDimStr);
        this.userIntensity = evaluator.getVariable(this.userIIStr);
        // user defined light
        this.light3 = { 
          x: Math.trunc(evaluator.getVariable(this.userIxStr)),
          y: Math.trunc(evaluator.getVariable(this.userIyStr)),
          z: Math.trunc(evaluator.getVariable(this.userIzStr))
        };

        this.updateCamera();

        this.ctx.setTransform(this.ratio, 0, 0, this.ratio, 0, 0);

        // draw the geometry
        this.draw();
      }
      // hide the space
      else {
        this.container.style.display = "none";
      }
    }

    /**
     *
     */
    updateCamera() {
      this.eye = descartesJS.scalarProd3D(this.Ojo, 1/this.scale);
    }

    /**
     *
     */
    rotateVertex(v) {
      // Z rotation
      angle = descartesJS.degToRad(this.evaluator.getVariable(this.rotZStr));
      cosAngle = Math.cos(angle);
      sinAngle = Math.sin(angle);

      newV1 = { 
        x: v.x*cosAngle - v.y*sinAngle,
        y: v.x*sinAngle + v.y*cosAngle,
        z: v.z
      };

      // Y rotation
      angle = descartesJS.degToRad(this.evaluator.getVariable(this.rotYStr));
      cosAngle = Math.cos(angle);
      sinAngle = Math.sin(angle);

      return { 
        x: newV1.z*sinAngle + newV1.x*cosAngle,
        y: newV1.y,
        z: newV1.z*cosAngle - newV1.x*sinAngle
      };
    }

    /**
     *
     */
    project(v) {
      let lambda = (this.eye.x) / (v.x - this.eye.x);
      return {
        x: this.getAbsoluteX( lambda*( this.eye.y - v.y) ),
        y: this.getAbsoluteY( lambda*( this.eye.z - v.z) ),
        z: this.eye.x - v.x
      };
    }

    /**
     *
     */
    computeColor(color, primitive, metal) {
      if (typeof(color) != "object") {
        if (color.includes("rgba")) {
          color = descartesJS.RGBAToHexColor(color);
        }
        else if (color.includes("#")) {
          color = new descartesJS.Color(color.slice(1));
        }
      }
      
      toEye = descartesJS.subtract3D(this.eye, primitive.avg);
      aveDistanceToEye = descartesJS.norm3D(toEye);
      unitToEye = descartesJS.scalarProd3D(toEye, 1/aveDistanceToEye);

      this.lights[3] = descartesJS.subtract3D(this.light3, primitive.avg);
      dl3 = descartesJS.norm3D(this.lights[3]);

      for (let i=0, l=this.intensity.length-1; i<l; i++) {
        intensity[i] = this.intensity[i]*this.dim;
      }
      intensity[3] = ((this.userIntensity*this.userIntensity)/dl3) || 0;

      I = (metal) ? this.dim/2 : this.dim/4;
      c = 0;

      normal = (primitive.direction < 0) ? primitive.normal : descartesJS.scalarProd3D(primitive.normal, -1);

      for (let i=0, l=this.lights.length; i<l; i++) {
        if (metal) {
          c = Math.max( 0, descartesJS.dotProduct3D(reflectedRay(this.lights[i], normal), unitToEye) );
          c = c*c*c;
        }
        else {
          c = Math.max(0, descartesJS.dotProduct3D(this.lights[i], normal));
        }

        I += intensity[i]*c;
      }

      I = Math.min(I, 1);

      r = Math.round(color.r*I);
      g = Math.round(color.g*I);
      b = Math.round(color.b*I);

      return `rgba(${r},${g},${b},${color.a})`;
    }



    /**
     * Draw the primitives of the graphics, the primitives are obtained from the update step
     */
    draw() {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      this.ctx.fillStyle = this.background.getColor();
      this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

      // draw the background image if any
      if ( (this.image) && (this.image.src != "") && (this.image.ready) && (this.image.complete) ) {
        if (this.bg_display == "topleft") {
          this.ctx.drawImage(this.image, 0, 0);
        }
        else if (this.bg_display == "stretch") {
          this.ctx.drawImage(this.image, 0, 0, this.w, this.h);
        }
        else if (this.bg_display == "patch") {
          this.ctx.fillStyle = ctx.createPattern(this.image, "repeat");
          this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        }
        else if (this.bg_display == "center") {
          this.ctx.drawImage(this.image, (this.w-this.image.width)/2, (this.h-this.image.height)/2);
        }
      }

      // if not interact with the space
      if (!this.click) {
        // update the graphics to build its primitives
        for (let graphics_i of this.graphics) {
          graphics_i.update();
        }
        
        this.primitives = [];
        // split the primitives if needed
        if (this.split) {
          for (let i=0, l=this.graphics.length; i<l; i++) {
            thisGraphics_i = this.graphics[i];

            for (let j=i+1; j<l; j++) {
              thisGraphicsNext = this.graphics[j];
              thisGraphics_i.splitFace(thisGraphicsNext);
              thisGraphicsNext.splitFace(thisGraphics_i);
            }

            this.primitives = this.primitives.concat( thisGraphics_i.primitives || [] );
          }
        }
        else {
          for (let i=0, l=this.graphics.length; i<l; i++) {
            thisGraphics_i = this.graphics[i];

            if (thisGraphics_i.split) {
              for (let j=i+1; j<l; j++) {
                thisGraphicsNext = this.graphics[j];

                if (thisGraphicsNext.split) {
                  thisGraphics_i.splitFace(thisGraphicsNext);
                }
              }
            }

            this.primitives = this.primitives.concat( thisGraphics_i.primitives || [] );
          }
        }
        // end split
      }

      for (let primitives_i of this.primitives) {
        primitives_i.computeDepth(this);
      }

      this.primitives = this.primitives.sort(sort_function);
      
      // draw the primitives
      if (this.render == "painter") {
        this.drawPainter(this.primitives);
      }
      else {
        for (let primitives_i of this.primitives) {
          primitives_i.draw(this.ctx, this);
        }
      }

      // draw the graphic controls
      for (let graphicsCtr_i of this.graphicsCtr) {
        graphicsCtr_i.draw();
      }
    }

    /**
     *
     */
    drawPainter(primitives) {
      let l = primitives.length;

      for (let i = 0; i < l; i++) {
        primitives[i].drawn = false;
      }

      let V = [];
      let drawface = [];
      let drawix = 0;
      let NC = l;
      let epsilon0 = 0.001;
      let epsilon = epsilon0;
      let NCa;
      let canDraw;

      while (NC > 0) {
        NCa = NC;

        for (let i=0; i<l; i++) {
          if (!primitives[i].drawn) {
            canDraw = true;
            for (let j=0; j<l; j++) {
              if (
                (j !== i) && 
                (!primitives[j].drawn) && 
                (primitives[i].inFrontOf(V, primitives[j], epsilon))
              ) {
                canDraw = false;
                break;
              }
            }
            if (canDraw) {
              NC--;
              drawface[drawix++] = primitives[i];
              primitives[i].drawn = true;
            }
          }
        }
        
        // If no face could be drawn (cycle or tie due to imprecision)
        if (NC === NCa) {
          epsilon *= 2;

          // If we increase the tolerance and it remains stuck, we break the loop; select the face with the greatest depth (the farthest one) from among those not yet drawn
          if (epsilon > 0.1) {
            let maxDepth = -Infinity;
            let candidateIdx = -1;

            for (let i = 0; i < l; i++) {
              if (!primitives[i].drawn && primitives[i].depth > maxDepth) {
                maxDepth = primitives[i].depth;
                candidateIdx = i;
              }
            }

            if (candidateIdx !== -1) {
              NC--;
              drawface[drawix++] = primitives[candidateIdx];
              primitives[candidateIdx].drawn = true;
            }

            // Reset epsilon for the remaining faces
            epsilon = epsilon0;
          }
        }
        else {
          epsilon = epsilon0;
        }
      }

      // draw the primitives
      for (let i = 0; i < l; i++) {
        drawface[i].draw(this.ctx, this);
      }
    }

    /**
     * 
     */
    rayFromEye(x, y) {
      return {
        x: -this.eye.x,
        y: (x - (this.w_2 + this.Ox))/this.scale - this.eye.y,
        z: ((this.h_2 + this.Oy) - y)/this.scale - this.eye.z,
      };
    }

    /**
     * 
     */
    destroy() {
      if (this.canvas) {
        this.canvas.width = this.canvas.height = 1;
      }
      this.primitives = [];
      this.textPrimitives = [];
      super.destroy();
    }

    //********************************************************************************************************************
    //********************************************************************************************************************
    //********************************************************************************************************************

    /**
     * start of a drag action
     */
    _dragStart(evt) {
      this.posAnte = descartesJS.getCursorPosition(evt, this.container);
      this.oldMouse.x = this.getRelativeX(this.posAnte.x);
      this.oldMouse.y = this.getRelativeY(this.posAnte.y);
    }

    /**
     * drag space
     */
    _dragMove(evt) {
      dispX = ( this.getAbsoluteX(this.oldMouse.x) - this.getAbsoluteX(this.mouse_x)) / 4;
      dispY = (-this.getAbsoluteY(this.oldMouse.y) + this.getAbsoluteY(this.mouse_y)) / 4;

      if ((dispX !== this.disp.x) || (dispY !== this.disp.y)) {
        this.alpha =  this.evaluator.getVariable(this.rotZStr) - dispX;
        this.beta  = -this.evaluator.getVariable(this.rotYStr) - dispY;

        // set the value to the rotation variables
        this.evaluator.setVariable(this.rotZStr, this.alpha);
        this.evaluator.setVariable(this.rotYStr, -this.beta);

        this.disp.x = dispX;
        this.disp.y = dispY;
        
        this.oldMouse.x = this.mouse_x;
        this.oldMouse.y = this.mouse_y;
      }
    }
    
  }

  /**
   *
   */
  function reflectedRay(l, uN) {
    r_rr = descartesJS.add3D(
      l,
      descartesJS.scalarProd3D(
        descartesJS.subtract3D(l, descartesJS.scalarProd3D(uN, descartesJS.dotProduct3D(l, uN))),
        -2
      )
    );
    N_rr = descartesJS.norm3D(r_rr);
    if (N_rr !== 0) {
      return descartesJS.scalarProd3D(r_rr, 1/N_rr);
    }
    return descartesJS.scalarProd3D(l, -1);
  }

  /**
   * 
   */
  function sort_function(a, b) {
    return b.depth - a.depth;
  }

  descartesJS.Space3D = Space3D;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  let evaluator;
  let container;
  let changeX;
  let changeY;
  let tmp;
  let file;
  let scrollVar;

  class SpaceHTMLIFrame extends descartesJS.Space {
    /**
     * Descartes IFrame space
     * @param {DescartesApp} parent the Descartes application
     * @param {String} values the values of the graphic
     */
    constructor(parent, values) {
      // call the parent constructor
      super(parent, values);

      evaluator = this.parent.evaluator;

      if (this._w_ != undefined) {
        let tmpW = evaluator.parser.parse(this._w_);
        this._w_ = (tmpW.type != "number") ? tmpW : undefined;
      }
      if (this._h_ != undefined) {
        let tmpH = evaluator.parser.parse(this._h_);
        this._h_ = (tmpH.type != "number") ? tmpH : undefined;
      }

      // if the web browser is firefox then a problem occurs with a none visible iframe
      this.isFirefox = (/firefox/i).test(window.navigator.userAgent);

      this.file = (this.file) ? this.file.trim() : "";

      // if the file name is an expression
      if ((/^\[.*\]$/).test(this.file)) {
        this.file = evaluator.parser.parse(this.file.slice(1, -1));
      }
      // if the file name is a string
      else if ((/^\'.*\'$/).test(this.file)) {
        this.file = evaluator.parser.parse(this.file);
      }
      // if is not an expression or a string, then is a string without single quotes
      else {
        this.file = evaluator.parser.parse(`'${this.file}'`);
      }
      
      // register the previous open file
      this.oldFile = evaluator.eval(this.file);    

      this.MyIFrame = descartesJS.newHTML("iframe", {
        marginheight : 0,
        marginwidth  : 0,
        frameborder  : 0,
        scrolling    : "auto",
        class        : "DescartesSpaceIframe",
      });
      if (this.oldFile != 0) {
        this.MyIFrame.setAttribute("src", this.oldFile);
      }

      var strStyle = (descartesJS.isIOS) ? "overflow:scroll;-webkit-overflow-scrolling:touch;overflow-scrolling:touch;" : "";

      this.container = descartesJS.newHTML("div", {
        id    : this.id,
        class : "DescartesSpaceIframeContainer",
        style : `width:${this.w}px;height:${this.h}px;left:${this.x}px;top:${this.y}px;z-index:${this.zIndex};${strStyle}`,
      });
      this.container.appendChild(this.MyIFrame);

      this.parent.container.insertBefore(this.container, this.parent.loader);

      // register the communication functions
      const self = this;
      this.MyIFrame.onload = function(evt) {
        let iframe = this;

        // set a value to a variable
        self.evaluator.setFunction(self.id + ".set",
          function(varName, value) {
            iframe.contentWindow.postMessage({ type: "set", name: varName, value: value }, "*");
            return 0;
          }
        );

        // update the scene
        self.evaluator.setFunction(self.id + ".update",
          function() {
            iframe.contentWindow.postMessage({ type: "update" }, "*");
            return 0;
          }
        );
        
        // exec a function of the scene
        self.evaluator.setFunction(self.id + ".exec",
          function (functionName, functionParameters) {
            iframe.contentWindow.postMessage({ type: "exec", name: functionName, value: functionParameters }, "*");
            return 0;
          }
        );

        // change the configuration of the iframe, this supposes tha the iframe has a DescartesJS scene 
        self.evaluator.setFunction(self.id + ".changeConf",
          function iframeChangeConfig(filename) {
            if (filename) {
              let content;

              if (descartesJS.cacheFiles[filename]) {
                content = descartesJS.cacheFiles[filename];
              }
              else {
                let embedElement = document.getElementById(filename);
                content = ((embedElement) && (embedElement.type == "descartes/embed")) ? embedElement.textContent : descartesJS.openFile(filename);
                content = (new DOMParser()).parseFromString(content, "text/html").querySelector("ajs");
                content = (content) ? content.innerHTML : "";
                descartesJS.cacheFiles[filename] = content;
              }

              iframe.contentWindow.postMessage({ type: "change_config", filename: filename, content: content }, "*");
            }
            return 0;
          }
        );

        // change the content of an iframe
        self.evaluator.setFunction(self.id + ".changeContent",
          function(data) {
            if (data) {
              let content = (new DOMParser()).parseFromString(data.replace(/\&sq;/g, "'"), "text/html").querySelector("ajs");
              content = (content) ? content.innerHTML : "";
              iframe.contentWindow.postMessage({ type: "change_content", content: content }, "*");
            }
          }
        );
        
        self.ImReady = !self.isFirefox;
        if (!self.isFirefox) {
          self.container.style.visibility = "visible";
          self.container.style.opacity = "1";
          self.container.style.zIndex = self.zIndex;
          self.container.style.display = (self.drawIfValue) ? "block" : "none";
        }
        self.MyIFrame.style.visibility = "visible";
        self.container.style.backgroundImage = "";
      }

      this.update();

      // a scroll variable to determine if the scroll is show or not
      this.evaluator.setVariable(this.id + "._scroll", 0);
    }
        
    /**
     * Init the space
     */
    init() {
      // call the init of the parent
      this.initSpace();
    }

    /**
     * Update the space
     */
    update(firstTime) {
      container = this.container;
      evaluator = this.evaluator;

      this.drawIfValue = evaluator.eval(this.drawif) > 0;

      if (this.ImReady) {
        container.style.display = (this.drawIfValue) ? "block" : "none";
      }
      else {
        container.style.visibility = (this.drawIfValue) ? "visible" : "hidden";
        container.style.opacity    = (this.drawIfValue) ? "1" : "0";
        container.style.zIndex     = (this.drawIfValue) ? this.zIndex : -1000;
      }

      if (this.drawIfValue) {
        if (firstTime) {
          this.x = this.y = Infinity;
        }

        tmp = evaluator.eval(this.xExpr) + this.displaceRegionWest;
        changeX = (this.x !== tmp);
        if (changeX) {
          this.x = tmp;
        }

        tmp = evaluator.eval(this.yExpr) + this.parent.plecaHeight  + this.displaceRegionNorth;
        changeY = (this.y !== tmp);
        if (changeY) {
          this.y = tmp;
        }

        if (this._w_ != undefined) {
          tmp = evaluator.eval(this._w_);
          if (this.w !== tmp) {
            container.style.width = tmp + "px";
            this.w = tmp;
          }
        }
        if (this._h_ != undefined) {
          tmp = evaluator.eval(this._h_);
          if (this.h !== tmp) {
            container.style.height = tmp + "px";
            this.h = tmp;
          }
        }

        // if the position change
        if ((changeX) || (changeY)) {
          container.style.left = this.x + "px";
          container.style.top  = this.y + "px";
        }

        file = evaluator.eval(this.file);
        if (file !== this.oldFile) {
          this.ImReady = false;

          if (!this.isFirefox) {
            container.style.display = "block";
            container.style.visibility = (this.drawIfValue) ? "visible" : "hidden";
            container.style.opacity    = (this.drawIfValue) ? "1" : "0";
            container.style.zIndex     = (this.drawIfValue) ? this.zIndex : -1000;
          }

          this.MyIFrame.style.visibility = "hidden";
          this.oldFile = file;

          // prevent add history entries when the source of an iframe change
          this.MyIFrame.contentWindow.location.replace(file);
        }
      
        scrollVar = evaluator.getVariable(this.id + "._scroll");
        
        if (scrollVar == 1) {
          this.MyIFrame.setAttribute("scrolling", "yes");
          this.MyIFrame.style.overflow = "";
        }
        else if (scrollVar == -1) {
          this.MyIFrame.setAttribute("scrolling", "no");
          this.MyIFrame.style.overflow = "hidden";
        }
        else {
          this.MyIFrame.setAttribute("scrolling", "auto");
          this.MyIFrame.style.overflow = "";
        }
      }
      else {
        // remove focus of the iframe
        this.MyIFrame.contentWindow.blur();
      }
    }

    /**
     * 
     */
    destroy() {
      if (this.MyIFrame) {
        this.MyIFrame.src = "about:blank";
        this.MyIFrame = null;
      }
      super.destroy();
    }
  }

  descartesJS.SpaceHTMLIFrame = SpaceHTMLIFrame;  
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {

  /**
   * Descartes loader
   * @param {<applet>} applet the applet to interpret
   */
  class DescartesLoader {
    constructor(parent) {
      this.children = parent.children;
      this.lessonParser = parent.lessonParser;
      this.images = parent.images;
      this.audios = parent.audios;
      this.parent = parent;

      const original_scale = 1.3;
      const original_w = 880;
      const original_h = 840;
      const barWidth = 726;
      const barHeight = 14;
      const svgStart = "data:image/svg+xml,";

      // add the embedded images in scripts with type="descartes/imagen"
      let embed_data;

      for (let img of document.querySelectorAll('script[type="descartes/imagen"]')) {
        parent.images[img.id] = new Image();
        parent.images[img.id].onload = function() {
          this.ready = 1;
        };
        embed_data = img.innerText.trim();

        if (embed_data.startsWith(svgStart)) {
          embed_data = encodeURIComponent(embed_data).replace(encodeURIComponent(svgStart), svgStart);
        }
        parent.images[img.id].src = embed_data;
      }

      this.imgLoader = descartesJS.newHTML("div", {
        class: "DescartesLoaderImage",
      });
      // add the image to the loader
      parent.loader.appendChild(this.imgLoader);

      this.progress = descartesJS.newHTML("progress", {
        class: "PBL",
        value: 0,
        max: 100,
      });

      // has a value in the parameter image_loader
      if (parent.imgLoader) {
        parent.loader.style.backgroundColor = "transparent";
        this.imgLoader.setAttribute("style", `background-image:url(${parent.imgLoader});background-size:contain;`);
      }
      // show the DescartesJS logo loader
      else {
        let scale = Math.min(
          2.5,
          (parent.width < parent.height) ? (parent.width / (original_w * original_scale)) : (parent.height / (original_h * original_scale))
        );

        this.imgLoader.setAttribute(
          "style",
          `background-image:url(${descartesJS.loaderImg.src});background-position:50% 33.5%;background-size:${original_w * scale}px;`
        );

        this.progress.setAttribute(
          "style",
          `left:${(parent.width - barWidth*scale)/2}px;top:${(parent.height*33.5)/100 + ((original_h+100)*scale)/2}px;width:${barWidth*scale}px;height:${barHeight*scale}px;`
        );

        // only add the progress bar with the default DescartesJS logo
        parent.loader.appendChild(this.progress);
      }

      this.initPreloader();
    }

    /**
     * Init the preload of images and audios
     */
    initPreloader() {
      let { images, audios } = this;
      let regExpImage = /[\w\.\-//]*(?:\.png|\.jpg|\.gif|\.svg|\.webp)/gi;
      let regExpAudio = /[\w\.\-//]*(?:\.ogg|\.oga|\.mp3|\.wav)/gi;
      let regExpMacro = /'macro'|'makro'/;

      let imageFilename;
      let audioFilename;
      let filename;
      let response;

      // check all children in the applet
      for (let children_i of this.children) {
        // macro patch, search images inside the macro
        if (regExpMacro.test(children_i.value)) {
          filename = response = null;

          for (let value_i of this.lessonParser.split(children_i.value)) {
            if (babel[value_i[0]] == "expresion") {
              filename = value_i[1];
              break;
            }
          }

          // the macro has a filename
          if (filename) {
            let macroElement = document.getElementById(filename);

            // the macro is embedded in the webpage
            if (macroElement && (macroElement.type == "descartes/macro")) {
              response = macroElement.text;
            }
            // the macro is in an external file
            else {
              response = descartesJS.openFile(filename);
            }
          }

          // the macro content is retrieved
          if (response) {
            imageFilename = response.match(regExpImage);

            if (imageFilename) {
              for (let imageFilename_j of imageFilename) {
                // if the filename is different to vacio.gif
                if ((!imageFilename_j.toLowerCase().endsWith("vacio.gif")) && (imageFilename_j.length > 4) && (!images[imageFilename_j])) {
                  images[imageFilename_j] = this.parent.getImageAux(imageFilename_j);
                }
              }
            }
          }
        }
        // macro patch

        // check if the children has an image filename
        imageFilename = children_i.value.match(regExpImage);

        // if imageFilename has a match then add the images
        if (imageFilename) {
          for (let imageFilename_j of imageFilename) {
            // if the filename is different to vacio.gif
            if ((!imageFilename_j.toLowerCase().endsWith("vacio.gif")) && (imageFilename_j.length > 4) && (!images[imageFilename_j])) {
              images[imageFilename_j] = this.parent.getImageAux(imageFilename_j);
            }
          }
        }

        // check if the children has an audio filename
        audioFilename = children_i.value.match(regExpAudio);

        // if audioFilename has a match then add the audios
        if (audioFilename) {
          for (let audioFilename_j of audioFilename) {
            if (!audios[audioFilename_j]) {
              audios[audioFilename_j] = this.parent.getAudioAux(audioFilename_j);
            }
          }
        }
      }

     
      // count how many images and audios
      let total  = Object.keys(images).length + Object.keys(audios).length;

      if (total == 0) {
        this.parent.initBuildApp();
        return;
      }

      let ready_counter;

      /**
       * Function that checks if all the media are loaded
       */
      let checkLoader = () => {
        ready_counter = 0;

        // how many images are loaded
        for (let img of Object.values(images)) {
          if ((img.ready) || (img.errorload)) {
            ready_counter++;
          }
        }

        // how many audios are loaded
        for (let aud of Object.values(audios)) {
          if ((aud.ready) || (aud.errorload)) {
            ready_counter++;
          }
        }

        // update the progress bar
        this.progress.setAttribute("value", ready_counter);

        // if the number of count elements is different to the total then execute again checkLoader
        if (ready_counter < total) {
          this.timer = descartesJS.setTimeout(checkLoader, 0);
        }
        // if the number of count elements is equal to the total, start the build of the app
        else {
          this.parent.initBuildApp();
        }
      };

      this.progress.setAttribute("max", total);
      checkLoader();
    }
  }

  descartesJS.DescartesLoader = DescartesLoader;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {

  /**
   * Descartes application interpreted with JavaScript
   * @param {<applet>} applet the applet to interpret
   */
  class DescartesApp {
    constructor(applet) {
      this.animation = {
        playing: false,
        play: () => {},
        stop: () => {},
        reinit: () => {},
      };

      this.ratio = descartesJS._ratio;

      this.URL = window.location.href;

      this.applet = applet;

      this.parentC = applet.parentNode;

      this.width  = parseFloat(applet.getAttribute("width"));
      this.height = parseFloat(applet.getAttribute("height"));

      this.decimal_symbol = ".";
      this.decimal_symbol_regexp = new RegExp("\\.", "g");

      this.language = "español";

      this.children = applet.getElementsByTagName("param");
      this.code = applet.getAttribute("code");

      this.images = {};
      this.audios = {};

      this.firstRun = true;

      this.abortController = this.signal = this._finishInitTimer = null;

      this.keyboard = new descartesJS.Keyboard(this);

      // function to prevent undefined error
      this.scaleToFit = () => {};

      // init the interpretation
      this.init();
    }

    /**
     * Init the variables needed for parsing and create the descartes scene
     */
    init() {
      // stop the animation, if the action init executes maybe the animation is playing
      this.stop();

      descartesJS.clearTimeout(this._finishInitTimer);
      this.readyApp = false;
      this.editableRegionVisible = false;

      // remove all global listeners registered in the previous run
      if (this.abortController) {
        this.abortController.abort();
      }
      this.abortController = new AbortController();
      this.signal = this.abortController.signal;

      this.evaluator = new descartesJS.Evaluator(this);

      // get the width and height of the scene
      this.evaluator.setVariable("DJS.w", this.width);
      this.evaluator.setVariable("DJS.h", this.height);

      // get the url parameter if any
      this.getURLParameters();

      this.lessonParser = new descartesJS.LessonParser(this);

      for (let { name, value } of this.children) {
        // get the buttons height
        if (babel[name] == "Buttons") {
          this.buttonsConfig = this.lessonParser.parseButtonsConfig(value);
        }

        // get image source for the loader
        else if (name == "image_loader") {
          this.imgLoader = value;
        }

        // get the cover parameter of the scene
        else if (name == "expand") {
          this.expand = value;
        }

        // set the docBase for the elements in the resources
        else if (name == "docBase") {
          let baseNode = document.getElementById("descartesJS_base");
          if (baseNode) {
            baseNode.href = value;
          }
          else {
            document.head.appendChild(
              descartesJS.newHTML("base", {
                id: "descartesJS_base",
                href: value
              })
            );
          }
        }

        // only search in the first <param> elements, the first space start with E_
        else if (name.startsWith("E_")) {
          break;
        }
      }

      // add external space container
      if ((this.externalSpace) && (this.externalSpace.container.parentNode)) {
        this.externalSpace.container.remove();
      }
      this.externalSpace = new descartesJS.SpaceExternal(this);

      // the regions
      this.northSpace = {
        container: descartesJS.newHTML("div"),
        controls: [],
      };
      this.southSpace = {
        container: descartesJS.newHTML("div"),
        controls: [],
      };
      this.eastSpace = {
        container: descartesJS.newHTML("div"),
        controls: [],
      };
      this.westSpace = {
        container: descartesJS.newHTML("div"),
        controls: [],
      };
      this.editableRegion = {
        container: descartesJS.newHTML("div"),
        textFields: [],
      };

      this.spaces = [];
      this.controls = [];
      this.auxiliaries = [];
      this.events = [];

      this.zIndex = this.tabindex = this.plecaHeight = this.nIframes = 0;

      // hide keyboard if it was open
      if (this.keyboard && this.keyboard.container) {
        this.keyboard.container.style.display = "none";
      }

      // code needed for reinit the lesson
      if (this.container != undefined) {
        this.cleanCanvasImages();
        this.container.remove();
        delete this.container;
        delete this.loader;
      }

      this.container = descartesJS.newHTML("div");
      /** Prevent show context menu when a right click occurs */
      this.container.addEventListener("contextmenu", descartesJS.preventDefault);
      /** */

      // add the loader
      this.loader = descartesJS.newHTML("div", {
        class: "DescartesLoader"
      });
      this.container.appendChild(this.loader);

      // append the lesson container to the applet container
      this.parentC.insertBefore(this.container, this.parentC.firstChild);
      this.container.width  = this.loader.width  = this.width;
      this.container.height = this.loader.height = this.height;
      this.container.className = "DescartesAppContainer";
      this.container.setAttribute("style", `width:${this.width}px;height:${this.height}px;`);

      // resize functions
      // scale the scene to cover the browser window area
      if (this.expand == "fit") {
        let cssNode = document.getElementById("StyleDescartesAppsPrint");
        if (!cssNode) {
          cssNode = descartesJS.newHTML("style", {
            rel: "stylesheet",
            type: "text/css",
            id: "StyleDescartesAppsPrint"
          });
          document.head.insertBefore(cssNode, document.head.firstChild);
        }
        cssNode.innerHTML = `@page{margin:0;size:${this.width}px ${this.height}px;}`;

        let meta_viewport = document.querySelector("meta[name=viewport]");
        if ((meta_viewport) && (window.parent == window)) {
          meta_viewport.setAttribute("content", "width=device-width,initial-scale=1.0,maximum-scale=1.0,user-scalable=no,viewport-fit=cover");
        }

        document.body.style.margin = document.body.style.padding = 0;
        document.body.style.width  = "100vw";
        document.body.style.height = "100dvh";
        document.body.style.overflow = "hidden";

        this.container.parentNode.removeAttribute("align");
        this.container.parentNode.style.overflow = "hidden";

        this.container.style.left = this.container.style.top = "50%";
        this.container.style.transformOrigin = "50% 50%";
        this.scaleToFit = function() {
          descartesJS.cssScale = Math.min(
            window.innerWidth  / this.width, 
            window.innerHeight / this.height
          );

          // set the dimensions of the parent container (usually the body element)
          this.container.parentNode.style.width  = window.innerWidth  + "px";
          this.container.parentNode.style.height = window.innerHeight + "px";

          this.container.style.transform = `translate(-50%, -50%) scale(${descartesJS.cssScale})`;
        };
        this.scaleToFit();
      }
      // expand the scene to fill the container area
      if (this.expand == "cover") {
        this.scaleToFit = function() {
          this.container.width  = this.width  = window.innerWidth;
          this.container.height = this.height = window.innerHeight;
          this.container.setAttribute("style", `width:${this.width}px;height:${this.height}px;`);

          try {
            this.update();
          } catch (e) {}

          if (this.spaces) {
            for (let space_i of this.spaces) {
              space_i.initSpace();
              space_i.init();
              space_i.update(true);
            }
          }
        };
        this.scaleToFit();
      }

      // first run
      if (this.firstRun) {
        this.loader.style.display = "block";
        new descartesJS.DescartesLoader(this);
        this.firstRun = false;
      }
      else {
        this.initBuildApp();
      }
    }

    /**
     * Init the parsing and creation of objects for the descartes lesson
     */
    initBuildApp() {
      descartesJS.showConfig = true;

      let lessonParser = this.lessonParser;
      let tmpSpaces = [];
      let tmpControls = [];
      let tmpAuxiliaries = [];
      let tmpGraphics = [];
      let tmp3DGraphics = [];
      let tmpAnimations = [];

      // check all the children
      for (let { name, value } of this.children) {
        // find if the scene is editable
        if (babel[name] == "editable") {
          descartesJS.showConfig = (babel[value] != "false");
        }

        // find the language of the lesson
        else if (babel[name] == "language") {
          this.language = value;
        }

        // find the parameters for the buttons
        else if (babel[name] == "Buttons") {
          this.buttonsConfig = lessonParser.parseButtonsConfig(value);
        }

        // find the decimal symbol
        else if (babel[name] == "decimal_symbol") {
          this.decimal_symbol = value;
          this.decimal_symbol_regexp = new RegExp("\\" + this.decimal_symbol, "g");
        }

        // find the descartes version
        else if (babel[name] == "version") {
          this.version = parseInt(value);
        }

        // if the name of the children start with "E" then is a space
        else if (name.startsWith("E_")) {
          if (value.includes("='HTMLIFrame'")) {
            this.nIframes++;
          }
          tmpSpaces.push(value);
        }

        // if the name of the children start with "C_" then is a control
        else if (name.startsWith("C_")) {
          tmpControls.push(value);
        }

        // if the name of the children start with "A_" then is an auxiliary
        else if (name.startsWith("A_")) {
          tmpAuxiliaries.push(value);
        }

        // if the name of the children start with "G" then is a graphic
        else if (name.startsWith("G_")) {
          tmpGraphics.push(value);
        }

        // if the name of the children start with "S" then is a tridimensional graphic
        else if (name.startsWith("S_")) {
          tmp3DGraphics.push(value);
        }

        // if the name of the children is "Animation" then is an animation
        else if (babel[name] == "Animation") {
          tmpAnimations.push(value);
        }
      }

      // init the spaces
      for (let tmpSpaces_i of tmpSpaces) {
        // create and add a space to the list of spaces
        this.spaces.push(lessonParser.parseSpace(tmpSpaces_i));
        // increase the z index for the next space is placed on the above space
        this.zIndex++;
      }

      // init the graphics
      tmpGraphics.forEach((elem, i) => {
        descartesJS.DEBUG.elemIndex = i;
        elem = lessonParser.parseGraphic(elem);
        if (elem) {
          this.editableRegionVisible = this.editableRegionVisible || elem.visible;
          elem.space.addGraph(elem);
        }
      });

      // init the tridimensional graphics
      tmp3DGraphics.forEach((elem, i) => {
        descartesJS.DEBUG.elemIndex = i;
        elem = lessonParser.parse3DGraphic(elem);
        if (elem) {
          elem.space.addGraph(elem, true);
        }
      });

      // init the controls
      for (let tmpControls_i of tmpControls) {
        this.controls.push(lessonParser.parseControl(tmpControls_i));
      }

      // init the auxiliary
      for (let tmpAuxiliaries_i of tmpAuxiliaries) {
        lessonParser.parseAuxiliar(tmpAuxiliaries_i);
      }

      // init the animation
      for (let tmpAnimations_i of tmpAnimations) {
        this.animation = lessonParser.parseAnimation(tmpAnimations_i);
      }

      // configure the regions
      this.configRegions();

      this.updateAuxiliaries();
      this.updateAuxiliaries(); // is needed

      for (let controls_i of this.controls) {
        controls_i.init();
      }
      this.updateControls();

      this.updateSpaces(true);

      // finish the interpretation
      this._finishInitTimer = descartesJS.setTimeout(() => {
        this.finishInit();
      }, 10 * this.nIframes);

      // event listener for copy the configuration of the scene
      document.addEventListener("keydown", (evt) => {
        if (((evt.ctrlKey) || (evt.commandKey) || (evt.metaKey)) && (evt.shiftKey) && (evt.key == "C")) {
          // console.log("Control+Shift+C o Command+Shift+C presionados!");
          navigator.clipboard.writeText(this.applet.outerHTML);
          // try to prevent that some browsers open the DOM inspector
          descartesJS.preventDefault(evt);
        }
      }, { signal: this.signal });
    }

    /**
     * Finish the interpretation
     */
    finishInit() {
      this.evaluator.setVariable("decimalSymbol", this.decimal_symbol);
      this.update();

      // when done remove the loader container from the DOM
      this.loader.remove();

      // if the window parent is different from the current window, then is embedded in an iFrame
      if (window.parent !== window) {
        this.parentC.style.margin = this.parentC.style.padding = "0";

        // iOS fix to the scroll in iframes
        // if the scene is in an iframe and expands to the container then prevent the scroll in the document
        if (this.expand == "fit") {
          window.addEventListener("touchmove", (evt) => {
            descartesJS.preventDefault(evt);
          }, { signal: this.signal, passive: false });
        }

        window.parent.postMessage({ type: "reportSize", href: this.URL, width: this.width, height: this.height }, "*");
        window.parent.postMessage({ type: "ready", value: this.URL }, "*");

        descartesJS.onResize();
      }

      // scene open in a new window
      if (window.opener) {
        window.opener.postMessage({ type: "isResizeNeeded", href: this.URL }, "*");
      }

      // init the external space only when showConfig == true
      if (descartesJS.showConfig) {
        this.externalSpace.init();
      }

      // trigger descartesReady event
      window.dispatchEvent(new CustomEvent("descartesReady", { detail: this }));

      /** */
      this.evaluator.setFunction("openKB", (layoutType, kb_x, kb_y, var_id, tf_x, tf_y, tf_w, tf_h, tf_fs, tf_val, tf_onlyText) => {
        let textfield = {
          x: tf_x,
          y: tf_y,
          w: tf_w,
          h: tf_h,
          fs: tf_fs + "px",
          value: tf_val + "",
          type: "custom",
          tagName: "textfield"
        };
        this.keyboard.show(null, layoutType, kb_x, kb_y, var_id, textfield, tf_onlyText);
      });

      this.readyApp = true;
    }

    /**
     * Adjust the size of the window if needed
     */
    adjustSize() {
      document.body.style.margin = document.body.style.padding = this.parentC.style.margin = this.parentC.style.padding = "0";

      let winWidth  = parseInt(this.width + 30);
      let winHeight = parseInt(this.height + 90);

      window.moveTo( parseInt(screen.width-winWidth)/2, parseInt(screen.height-winHeight)/2 );
      window.resizeTo(winWidth, winHeight);
      descartesJS.onResize();
    }

    /**
     * Configure the regions
     */
    configRegions() {
      let buttonsConfig = this.buttonsConfig || {};
      let principalContainer = this.container;
      let parser = this.evaluator.parser;

      // the north region with about and config buttons
      let northRegionHeight = this._configHorizontalRegion(
        buttonsConfig,
        principalContainer,
        parser,
        "north",
        this.northSpace,
        buttonsConfig.rowsNorth,
        [
          {
            show: buttonsConfig.about,
            width: 100,
            name: (this.language == "english") ? "about" : "créditos",
            action: { execute: descartesJS.showAbout },
            position: "left",
          },
          {
            show: buttonsConfig.config,
            width: 100,
            name: "config",
            action: "config",
            position: "right",
          }
        ]
      );

      // the south region with init and clear buttons
      let southRegionHeight = this._configHorizontalRegion(
        buttonsConfig,
        principalContainer,
        parser,
        "south",
        this.southSpace,
        buttonsConfig.rowsSouth,
        [
          {
            show: buttonsConfig.init,
            width: 100,
            name: (this.language == "english") ? "init" : "inicio",
            action: "init",
            position: "left",
          },
          {
            show: buttonsConfig.clear,
            width: 100,
            name: this.language == "english" ? "clear" : "limpiar",
            action: "clear",
            position: "right",
          }
        ]
      );

      // the west region to allocate space for the region
      let westRegionWidth = this._configVerticalRegion( buttonsConfig, principalContainer, parser, "west", this.westSpace, buttonsConfig.widthWest, northRegionHeight, southRegionHeight );

      // the east region to allocate space for the region
      let eastRegionWidth = this._configVerticalRegion( buttonsConfig, principalContainer, parser, "east", this.eastSpace, buttonsConfig.widthEast, northRegionHeight, southRegionHeight );

      let editableRegionHeight = (this.editableRegionVisible) ? this._configEditableRegion(buttonsConfig, principalContainer, southRegionHeight) : 0;

      // get the final displacements
      this.displaceRegionNorth = northRegionHeight;
      this.displaceRegionSouth = southRegionHeight + editableRegionHeight;
      this.displaceRegionWest = westRegionWidth;
      this.displaceRegionEast = eastRegionWidth;

      // with the new dimension init the spaces
      for (let space of this.spaces) {
        space.init();
      }
    }

    /**
     * Helper function for horizontal regions (north and south)
     * return region height
     * @private
     */
    _configHorizontalRegion(buttonsConfig, principalContainer, parser, regionName, region, numRows, specialButtons) {
      let controls = region.controls;
      let activeSpecialButtons = specialButtons.filter((btn) => btn.show);

      // if there is nothing to display, do nothing and return height 0
      if ((numRows <= 0) && (controls.length == 0) && (activeSpecialButtons.length == 0)) {
        return 0;
      }

      // calculate height of the region
      let rows = (numRows > 0) ? numRows : 1;
      let regionHeight = buttonsConfig.height * rows;

      // create and position the region container
      let container = region.container;
      container.id = `descartesJS_${regionName}`;

      let verticalPosition = (regionName == "north") ? `top:${this.plecaHeight}px;` : "bottom:0;";
      container.setAttribute("style", `width:${principalContainer.width}px;height:${regionHeight}px;left:0;${verticalPosition}`);
      principalContainer.insertBefore(container, this.loader);

      // calculate the available width for controls
      let availableWidth = principalContainer.width;
      let leftDisplacement = 0;
      for (let btn of activeSpecialButtons) {
        availableWidth = availableWidth - btn.width;
        if (btn.position == "left") {
          leftDisplacement = leftDisplacement + btn.width;
        }
      }

      // config controls
      if (controls.length > 0) {
        let controlsPerRow = Math.ceil(controls.length / rows);
        let controlWidth = availableWidth / controlsPerRow;

        for (let i=0, l=controls.length; i<l; i++) {
          controls[i].expresion = parser.parse( `(${leftDisplacement+controlWidth*(i%controlsPerRow)},${buttonsConfig.height*Math.floor(i/controlsPerRow)},${controlWidth},${buttonsConfig.height})` );

          controls[i].init();
        }
      }

      // create special buttons (about, config, init, clear)
      let currentRightOffset = 0;
      let x;

      for (let btnConfig of activeSpecialButtons) {
        if (btnConfig.position == "left") {
          x = leftDisplacement - btnConfig.width;
        }
        else {
          x = principalContainer.width - currentRightOffset - btnConfig.width;
          currentRightOffset += btnConfig.width;
        }

        let buttonOptions = {
          region: regionName,
          name: btnConfig.name,
          font_size: parser.parse("15"),
          expresion: parser.parse(`(${x},0,${btnConfig.width},${regionHeight})`),
        };
        if (typeof btnConfig.action == "string") {
          buttonOptions.action = btnConfig.action;
        }

        let newButton = new descartesJS.Button(this, buttonOptions);

        if (typeof btnConfig.action == "object") {
          newButton.actionExec = btnConfig.action;
        }
        newButton.update();
      }

      return regionHeight;
    }

    /**
     * Helper function to configure vertical regions (east and west)
     * return region width
     * @private
     */
    _configVerticalRegion(buttonsConfig, principalContainer, parser, regionName, region, regionWidth, northHeight, southHeight) {
      let controls = region.controls;
      if (controls.length == 0 || !regionWidth) {
        return 0;
      }

      // calculate height of the region
      let regionHeight = principalContainer.height - northHeight - southHeight;

      // create and position the region container
      let container = region.container;
      container.id = `descartesJS_${regionName}`;

      let horizontalPosition = regionName == "west" ? "left" : "right";
      container.setAttribute("style", `width:${regionWidth}px;height:${regionHeight}px;${horizontalPosition}:0;top:${northHeight}px;`);
      principalContainer.insertBefore(container, this.loader);

      for (let i=0, l=controls.length; i<l; i++) {
        controls[i].expresion = parser.parse(`(0,${buttonsConfig.height * i},${regionWidth},${buttonsConfig.height})`);
        controls[i].init();
      }

      return regionWidth;
    }

    /**
     * Helper function to configure the editable region.
     * @private
     */
    _configEditableRegion(buttonsConfig, principalContainer, southRegionHeight) {
      let editableRegionHeight = buttonsConfig.height;

      let container = this.editableRegion.container;
      container.id = "descartesJS_editableRegion";

      let topPosition = principalContainer.height - southRegionHeight - editableRegionHeight;
      container.setAttribute("style", `position:absolute;width:${principalContainer.width}px;height:${editableRegionHeight}px;left:0;top:${topPosition}px;`);
      principalContainer.insertBefore(container, this.loader);

      let textFields = this.editableRegion.textFields;
      let textFieldWidth = principalContainer.width / textFields.length;
      let fontSize = descartesJS.getFieldFontSize(editableRegionHeight);

      // configure the text fields in the region
      for (let i=0, l=textFields.length; i<l; i++) {
        let field = textFields[i];

        if (field.type == "div") {
          container.appendChild(field.container);
          field.container.setAttribute("style", `font-family:${descartesJS.sansserif_font};width:${textFieldWidth - 4}px;height:${editableRegionHeight}px;position:absolute;left:${i * textFieldWidth}px;top:0;`);

          let label = field.container.firstChild;
          label.firstChild.textContent = label.firstChild.textContent.slice(3, -3);
          label.setAttribute("style", `font-family:${descartesJS.sansserif_font};font-size:${fontSize}px;padding-top:0;background-color:#e0e4e8;position:absolute;left:0;top:0;height:${editableRegionHeight}px;text-align:center;line-height:${editableRegionHeight}px;`);
          let labelWidth = label.offsetWidth;
          label.style.width = `${labelWidth}px`;

          let textfield = field.container.lastChild;
          textfield.setAttribute("style", `font-family:${descartesJS.monospace_font};font-size:${fontSize}px;width:${textFieldWidth - labelWidth}px;height:${editableRegionHeight}px;position:absolute;left:${labelWidth}px;top:0;border:2px groove white;`);
        }
        else {
          container.appendChild(field);
          field.setAttribute("style", `font-family:${descartesJS.monospace_font};font-size:${fontSize}px;width:${textFieldWidth}px;height:${editableRegionHeight}px;position:absolute;left:${i * textFieldWidth}px;top:0;border:2px groove white;`);
        }
      }

      return editableRegionHeight;
    }

    /**
     * Update the applet
     */
    update() {
      this.updateAuxiliaries();
      this.updateControls();
      this.updateEvents();
      this.updateControls();
      this.updateSpaces();
    }

    /**
     * Change the click to 0 in all spaces
     */
    clearClick() {
      for (let space_i of this.spaces) {
        space_i.clearClick();
      }
    }

    /**
     *
     */
    removeButtonClick() {
      descartesJS.newBlobContent = null;
      for (let control_i of this.controls) {
        control_i.buttonClick = control_i.isPointerDown = false;
      }
    }

    /**
     * Deactivate the graphic controls
     */
    deactivateControls() {
      for (let control_i of this.controls) {
        if (control_i.deactivate) {
          control_i.deactivate();
        }
      }
    }

    /**
     * Update the auxiliaries
     */
    updateAuxiliaries() {
      for (let aux_i of this.auxiliaries) {
        aux_i.update();
      }
    }

    /**
     * Update the events
     */
    updateEvents() {
      for (let event_i of this.events) {
        event_i.update();
      }
    }

    /**
     * Update the controls
     */
    updateControls() {
      for (let control_i of this.controls) {
        control_i.update();
      }
    }

    /**
     * Update the spaces
     */
    updateSpaces(first_time) {
      for (let space_i of this.spaces) {
        space_i.update(first_time);
      }
    }

    /**
     * Clear the trace in the space
     */
    clear() {
      for (let space_i of this.spaces) {
        space_i.spaceChange = true;
        if (space_i.drawBackground) {
          space_i.drawBackground();
        }
      }
    }

    /**
     * Play the animation
     */
    play() {
      this.animation.play();
    }

    /**
     * Stop the animation
     */
    stop() {
      this.animation.stop();
    }

    /**
     * Reinit the animation
     */
    reinitAnimation() {
      this.animation.reinit();
    }

    /**
     * Stop the playing audios
     */
    stopAudios() {
      // stop the animation
      this.stop();

      // stop the audios
      for (let audio of Object.values(this.audios)) {
        if ((audio) && (typeof(audio.pause) == "function")) {
          audio.pause();
          audio.currentTime = 0;
        }
      }
    }

    /**
     * Get an image by name
     * @param {String} name the name of the image
     * @return {Image} the image with the name
     */
    getImage(name) {
      if (name) {
        // if the image do not exist then create a new image
        if (!this.images[name]) {
          this.images[name] = this.getImageAux(name);
        }
        return this.images[name];
      }
      // return an empty image
      return new Image();
    }

    /**
     * Get image helper function
     */
    getImageAux(filename) {
      const img = new Image();
      if (filename.startsWith("http")) {
        img.crossOrigin = "Anonymous";
      }
      img.onload = function() {
        this.ready = 1;
      };
      img.onerror = function() {
        this.errorload = 1;
      };
      img.src = filename;
      return img;
    }

    /**
     * Get an audio by name
     * @param {String} name the name of the audio
     * @return {Audio} the audio with the name
     */
    getAudio(name) {
      if (name) {
        // if the audio do not exist then create a new audio
        if (!this.audios[name]) {
          this.audios[name] = this.getAudioAux(name);
        }
        return this.audios[name];
      }
      //return an empty audio
      return new Audio();
    }

    /**
     * Get audio helper function
     */
    getAudioAux(filename) {
      let audio = new Audio(filename);
      audio.filename = filename;

      let onCanPlayThrough = function() {
        this.ready = 1;
      };

      let onError = function() {
        if ( (!this.canPlayType("audio/" + this.filename.slice(-3))) && (this.filename.slice(-3) == "mp3") ) {
          audio = new Audio(this.filename.replace("mp3", "ogg"));
          audio.filename = this.filename.replace("mp3", "ogg");
          audio.addEventListener("canplaythrough", onCanPlayThrough);
          audio.addEventListener("load", onCanPlayThrough);
          audio.addEventListener("error", onError);
          audio.load();
        }
        else {
          console.warn(`El archivo ${filename} no puede ser reproducido`);
          this.errorload = 1;
        }
      };
      audio.addEventListener("canplaythrough", onCanPlayThrough);
      audio.addEventListener("load", onCanPlayThrough);
      audio.addEventListener("error", onError);

      if (descartesJS.hasTouchSupport) {
        audio.load();
        audio.play();
        descartesJS.setTimeout(() => {
          audio.pause();
        }, 20);
        audio.ready = 1;
      }
      else {
        audio.load();
      }

      return audio;
    }

    /**
     * Get a control by a component identifier
     * @param {String} cID the component identifier of the control
     * @return {Control} return a control with a component identifier or a dummy control if not find
     */
    getControlByCId(cID) {
      return this.getControlById(cID, true);
    }

    /**
     * Get a control by identifier
     * @param {String} id the identifier of the control
     * @return {Control} return a control with identifier or a dummy control if not find
     */
    getControlById(id, cID) {
      let param = (!cID) ? "id" : "cID";
      for (let control_i of this.controls) {
        if (control_i[param] == id) {
          return control_i;
        }
      }

      return { update: () => {}, w: 0, h: 0 };
    }

    /**
     * Get a space by a component identifier
     * @param {String} cId the component identifier of the space
     * @return {Space} return a space with the component identifier or a dummy space if not find
     */
    getSpaceByCId(cID) {
      return this.getSpaceById(cID, true);
    }

    /**
     * Get a space by identifier
     * @param {String} cId the identifier of the space
     * @return {Space} return a space with the identifier or a dummy space if not find
     */
    getSpaceById(id, cID) {
      let param = (cID) ? "cID" : "id";
      for (let space_i of this.spaces) {
        if (space_i[param] == id) {
          return space_i;
        }
      }

      return { update: () => {}, w: 0, h: 0 };
    }

    /**
     * Get the parameters in the URL an set the values in the URL object
     * ex. index.html?var1=0&var2=hi, creates URL.var1=0 y URL.var2='hi'
     */
    getURLParameters() {
      // new URLSearchParams(window.location.search) gets the "?var=0&var2=hi" part
      for (const [key, value] of (new URLSearchParams(window.location.search).entries())) {
        // +VAR if VAR is a number then +VAR is a number, but if is not a number the +VAR is NaN; NaN==NaN always is false
        this.evaluator.setVariable( `URL.${key}`, (+value == +value) ? parseFloat(value) : value );
      }
    }

    /**
     *
     */
    cleanCanvasImages() {
      for (let canvas of this.container.querySelectorAll("canvas")) {
        canvas.width = canvas.height = 1;
        canvas.style.width = canvas.style.height = "1px";
      }

      for (let space of this.spaces) {
        if (space.destroy) {
          space.destroy();
        }
        else {
          space.canvas = space.ctx = space.backCanvas = space.backCtx = null;
        }
      }

      for (let [key, img] of Object.entries(this.images)) {
        if ((img.nodeName) && (img.nodeName.toLowerCase() == "canvas")) {
          delete this.images[key];
        }
      }
    }
  }

  descartesJS.DescartesApp = DescartesApp;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {

  const DEBUG = {
    PARENTHESIS_CLOSING: "Faltan paréntesis por cerrar",
    PARENTHESIS_OPENING: "Faltan paréntesis por abrir",
    BRACKET_CLOSING: "Faltan corchetes por cerrar",
    BRACKET_OPENING: "Faltan corchetes por abrir",
    INCOMPLETE_IF: "Condicional incompleta",
    EXPRESSION: "En la expresión",
  };

  DEBUG.setError = function(type, expr) {
    let errStr = `Error: ${type} en《 ${expr} 》`;
    let tmpErr = "";
    let extraErr = (/doExpr|init/).test(babel[this.pName])
                   ? " en la línea " + (this.lineCount+1)
                   : "";

    switch (this.objectName) {
      case("Graphic"):
        errStr += `En el gráfico #${this.elemIndex+1} de tipo 「${this.idName}」, en el parámetro 「${this.pName}」.`;
      break;

      case("Auxiliar"):
        tmpErr = (/event|algorithm|constant/).test(this.typeName) ? "En el programa " : "En la definición ";
        errStr += `${tmpErr}「${this.idName}」, en el parámetro 「${this.pName}」${extraErr}.`;
      break;

      case("Animation"):
        tmpErr = ". En la Animación";
        errStr += `${tmpErr}, en el parámetro 「${this.pName}」${extraErr}.`;
      break;
    }

    console.info(errStr);
  }

  descartesJS.DEBUG = DEBUG;
})(descartesJS);

/**
 * @author Joel Espinosa Longi
 * @licencia LGPL - http://www.gnu.org/licenses/lgpl.html
 */

((descartesJS) => {
  var applets_cache = {};

  /**
   * Array to store the javascript replacements of the java applets
   * type [DescartesApp]
   * @private
   */
  descartesJS.apps = [];

  //////////////////////////////////////////////////////////////////////////////////////////////////
  // The following code is executed immediately
  //////////////////////////////////////////////////////////////////////////////////////////////////
  /**
   * Hide the applets in the page
   */
  let cssNode = document.getElementById("StyleDescartesApps");

  if (cssNode) {
    cssNode.remove();
  }

  // create the CSS style to hide the applets
  cssNode = descartesJS.newHTML("style", {
    id   : "StyleDescartesApps",
    type : "text/css",
    rel  : "stylesheet",
  });

  cssNode.innerHTML = "applet.DescartesJS,applet,ajs.DescartesJS,ajs{display:none;}";

  // add the style in the head of the document
  document.head.appendChild(cssNode);
  //////////////////////////////////////////////////////////////////////////////////////////////////

  /**
   * Function to handle the resize of the browser
   */
  descartesJS.onResize = function() {
    // if is adaptive then scale it
    if (descartesJS.apps.length > 0) {
      descartesJS.apps[0].scaleToFit();
    }
  }

  /**
   * Function to handle the load event of the document
   */
  async function onLoad() {
    // try to load the fonts from external files
    for (let font_name of ["descartesJS_serif", "descartesJS_sansserif", "descartesJS_monospace", "descartesJS_math", "DJS_serif", "DJS_sansserif", "DJS_monospace"]) {
      document.fonts.load(`9px ${font_name}`);
      document.fonts.load(`bold 9px ${font_name}`);
      document.fonts.load(`italic 9px ${font_name}`);
      document.fonts.load(`bold italic 9px ${font_name}`);
    }

    // wait for all fonts
    await document.fonts.ready;

    // get the features for interpreting Descartes applets
    descartesJS.getFeatures();

    // if has support for canvas start the interpretation
    if (descartesJS.hasCanvas) {
      // remove elements with "DescartesAppContainer" class, to remove extra data included in a previous interpretation
      for (let element of document.querySelectorAll(".DescartesAppContainer")) {
        element.remove();
      }

      // Make the javascript replacements of the java applets
      // find all applet or ajs tags with attribute "code" equal to "Descartes", "DescartesJS" or "DescartesWeb2_0"
      for (let applet of document.querySelectorAll("applet,ajs")) {
        if ( (/descartes/i).test(applet.getAttribute("code")) ) {
          descartesJS.apps.push( new descartesJS.DescartesApp(applet) );
          applet.className = "DescartesJS";
        }
      }

      window.addEventListener("resize", descartesJS.onResize);
    }
    // if has not support for canvas show the applets and don't interpret
    else {
      cssNode.remove();
    }
  }

  /**
   * Function to handle the message between iframes
   * @param {Event} evt the evt of receive a message
   */
  descartesJS.onMessage = function(evt) {
    if (descartesJS.apps.length > 0) {
      let data = evt.data;

      // empty message
      if (!data) {
        return;
      }

      let evaluator = descartesJS.apps[0].evaluator;

      switch (data.type) {
        // set a value to a variable, vector or matrix
        case "set": {
          if ((typeof(data.value) == "string") || (typeof(data.value) == "number")) {
            evaluator.setVariable(data.name, data.value);
          }
          else {
            if ((data.value) && (data.value.rows != undefined)) {
              evaluator.matrices[data.name] = data.value;
            }
            else {
              evaluator.vectors[data.name] = data.value;
            }
          }
          break;
        }

        // update the scene
        case "update": {
          descartesJS.apps[0].update();
          break;
        }

        // execute a function
        case "exec": {
          let fun = evaluator.getFunction(data.name);
          if (fun) {
            fun.apply(evaluator, (""+data.value).split(","));
          }
          break;
        }

        // the scene needs a resize then send a message to the sender to do a resize 
        case "isResizeNeeded": {
          evt.source.postMessage({ type: "doResize" }, "*");
          break;
        }

        // adjust the size in case is needed
        case "doResize": {
          descartesJS.apps[0].adjustSize();
          break;
        }

        // the iframe needs a change in his configuration
        case "change_config": {
          let new_applets;

          if (applets_cache[data.filename]) {
            new_applets = applets_cache[data.filename];
          }
          else {
            new_applets = new DOMParser().parseFromString(data.content, "text/html").getElementsByTagName("param");
            applets_cache[data.filename] = new_applets;
          }

          descartesJS.apps[0].children = new_applets;
          descartesJS.apps[0].init();
          break;
        }

        // the iframe needs a change in his content
        case "change_content": {
          descartesJS.apps[0].children = new DOMParser().parseFromString(data.content, "text/html").getElementsByTagName("param");
          descartesJS.apps[0].init();
          break;
        }
      } // end switch
    }
  }

  // if the DescartesJS library is loaded multiple times, prevent the collision of different versions
  if (descartesJS.loadLib == undefined) {
    descartesJS.loadLib = true;

    // register the onload event
    window.addEventListener("load", onLoad);

    // register the message event, to handle the messages between iframes
    window.addEventListener("message", descartesJS.onMessage);

    // add event listener to transitions of spaces
    for (let element of ["webkitTransitionEnd", "transitionend", "oTransitionEnd", "MSTransitionEnd"]) {
      window.addEventListener(element, descartesJS.onResize);
    }
  }

})(descartesJS);


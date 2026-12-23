/* ELINE — Menú / Menu. Cada texto va como ['español', 'english'].
   v:1 = opción ovolactovegetariana · g = gramaje · o = opciones/complementos */
window.MENU = {
  /* ───────────── ALIMENTOS / FOOD ───────────── */
  food: [
    {
      id: 'desayunos', t: ['Desayunos', 'Breakfast'], s: ['Hasta la 1:00 p. m.', 'Until 1:00 p.m.'], img: 'chiles',
      items: [
        { n: ['Tazón de fruta de temporada', 'Seasonal fruit bowl'], p: '76', v: 1,
          d: ['Cubos de fruta, acompañados de yogurt natural, granola de la casa y miel de abeja.', 'Diced fruit served with plain yogurt, house granola and honey.'] },
        { n: ['Tazón de frutos rojos', 'Berry bowl'], p: '135', v: 1,
          d: ['Fresas, zarzamoras y moras azules con yogurt natural y miel de agave.', 'Strawberries, blackberries and blueberries with plain yogurt and agave syrup.'] },
        { n: ['Pan francés', 'French toast'], p: '168', v: 1,
          d: ['Pan brioche espolvoreado con azúcar glass, acompañado de ricotta, avellanas tostadas y miel de vainilla.', 'Brioche dusted with powdered sugar, served with ricotta, toasted hazelnuts and vanilla honey.'] },
        { n: ['Waffles con pollo frito', 'Chicken & waffles'], p: '226',
          d: ['Acompañados de tiras de pollo frito (80 g), mantequilla de cítricos y miel de abeja MOZ®.', 'Served with fried chicken strips (80 g), citrus butter and MOZ® honey.'] },
        { n: ['Waffles', 'Waffles'], p: '147', v: 1, ph: 'waffles',
          d: ['Acompañados de mantequilla de cítricos y miel maple.', 'Served with citrus butter and maple syrup.'] },
        { n: ['Hot cakes', 'Pancakes'], p: '158', v: 1,
          d: ['Acompañados de mantequilla de cítricos y miel maple.', 'Served with citrus butter and maple syrup.'] },
        { n: ['Avocado toast', 'Avocado toast'], p: '158', v: 1, ph: 'avocado-toast',
          d: ['Rebanada de pan de masa madre tostado, con machacado de aguacate, pimientos asados y dos huevos pochados.', 'Toasted sourdough slice with smashed avocado, roasted peppers and two poached eggs.'] },
        { n: ['Enchiladas', 'Enchiladas'], p: '189',
          d: ['Rellenas de pollo y bañadas con cualquiera de nuestras salsas de la casa: roja (serrano), verde (cuaresmeño) o tres chiles (ancho, mulato y guajillo).', 'Filled with chicken and topped with your choice of house salsa: red (serrano), green (cuaresmeño) or three-chile (ancho, mulato and guajillo).'] },
        { n: ['Molletes tradicionales', 'Traditional molletes'],
          d: ['Dos rebanadas de baguette rústica con una cama de nuestros frijoles hechos en casa y queso manchego gratinado. Acompañados de pico de gallo. Combínalos con:', 'Two slices of rustic baguette topped with our house-made beans and melted Manchego cheese. Served with pico de gallo. Pair them with:'],
          o: [[['Tocino o jamón de pierna', 'Bacon or ham'], '165'], [['Chicharrón grueso', 'Thick pork crackling'], '185']] },
        { n: ['Molletes ELINE', 'ELINE molletes'], p: '158', v: 1,
          d: ['Dos rebanadas de baguette rústica con una cama de nuestros frijoles hechos en casa, quesos manchego, gruyère y de cabra gratinados. Acompañados de pico de gallo.', 'Two slices of rustic baguette with our house-made beans and melted Manchego, Gruyère and goat cheese. Served with pico de gallo.'] },
        { n: ['Chilaquiles ELINE', 'ELINE chilaquiles'], p: '126', v: 1, ph: 'chilaquiles',
          d: ['Crujientes totopos bañados con nuestras recetas a elegir: roja (serrano), verde (cuaresmeño) o tres chiles (ancho, mulato y guajillo). Acompáñalos con:', 'Crispy tortilla chips bathed in your choice of our salsas: red (serrano), green (cuaresmeño) or three-chile (ancho, mulato and guajillo). Add:'],
          o: [[['Huevo', 'Egg'], '+ 34'], [['Pollo o cecina', 'Chicken or cecina (cured beef)'], '+ 72']] },
        { n: ['Chilaquiles en salsa de frijol y hoja santa', 'Chilaquiles in bean & hoja santa sauce'], p: '170',
          d: ['Crujientes totopos bañados en salsa de frijol y hoja santa, acompañados de moronas de chorizo frito, queso fresco y crema.', 'Crispy tortilla chips in bean and hoja santa sauce, topped with crumbled fried chorizo, fresh cheese and cream.'] },
        { n: ['Huevos rancheros', 'Huevos rancheros'], p: '177', v: 1,
          d: ['Dos huevos estrellados servidos sobre tortilla, cama de frijoles, crema y salsa roja.', 'Two fried eggs served over a tortilla with beans, cream and red salsa.'] },
        { n: ['Huevos divorciados', 'Huevos divorciados'], p: '195', ph: 'divorciados',
          d: ['Dos huevos estrellados montados sobre tortilla, cama de frijoles, salsa roja y verde, crema y queso fresco; servidos con chicharrón estilo norteño en trozos.', 'Two fried eggs over tortilla and beans, with red and green salsa, cream and fresh cheese; served with chunks of northern-style chicharrón.'] },
        { n: ['Huevos aporreados', 'Huevos aporreados'], p: '209',
          d: ['Huevos revueltos bañados con salsa roja, queso Cotija, crema y cecina, se acompañan con chile de árbol.', 'Scrambled eggs in red salsa with Cotija cheese, cream and cecina (cured beef), served with chile de árbol.'] },
        { n: ['Huevos rotos', 'Huevos rotos (broken eggs)'], p: '209',
          d: ['Dos huevos estrellados montados sobre papas a la francesa y acompañados de láminas de jamón serrano (30 g).', 'Two fried eggs over French fries with slices of serrano ham (30 g).'] },
        { n: ['Shakshuka', 'Shakshuka'], p: '199', v: 1,
          d: ['Huevos escalfados en salsa de tomate especiada, queso de cabra y pimiento, servidos con pan pita.', 'Eggs poached in spiced tomato sauce with goat cheese and peppers, served with pita bread.'] },
        { n: ['Huevos benedictinos', 'Eggs Benedict'], p: '199',
          d: ['Dos huevos pochados y jamón de pierna, servidos sobre muffin inglés y bañados en salsa bechamel y holandesa.', 'Two poached eggs and ham on an English muffin, topped with béchamel and hollandaise.'] },
        { n: ['Omelette de espinaca y queso de cabra', 'Spinach & goat cheese omelette'], p: '184', v: 1,
          d: ['Relleno de espinacas salteadas y queso de cabra, acompañado de frijoles refritos.', 'Filled with sautéed spinach and goat cheese, served with refried beans.'] },
        { n: ['Bagel de salmón ahumado', 'Smoked salmon bagel'], p: '231',
          d: ['Salmón ahumado rebanado, queso crema, alcaparras y cebolla morada. Acompañado de ensalada verde aderezada.', 'Sliced smoked salmon, cream cheese, capers and red onion. Served with a dressed green salad.'] },
      ]
    },
    {
      id: 'sandwiches', t: ['Sándwiches', 'Sandwiches'], ph: 'sandwiches', s: ['Todo el día · Acompañados de papas o ensalada', 'All day · Served with fries or salad'],
      items: [
        { n: ['Leo', 'Leo'], p: '170',
          d: ['Sándwich en bollo brioche con huevos revueltos cremosos —cocinados lentamente en mantequilla—, tocino, queso americano y nuestra mayonesa-sriracha.', 'Brioche bun with creamy scrambled eggs —slow-cooked in butter—, bacon, American cheese and our sriracha mayo.'] },
        { n: ['Focaccia con verduras', 'Grilled vegetable focaccia'], p: '179', v: 1,
          d: ['Pan reposado con verduras al grill, queso de cabra, avellanas tostadas, mostaza y mayonesa de hierbas.', 'Focaccia with grilled vegetables, goat cheese, toasted hazelnuts, mustard and herb mayo.'] },
        { n: ['BLT', 'BLT'], p: '179',
          d: ['Pan de masa madre con mayonesa, tocino al horno, lechuga y jitomate.', 'Sourdough with mayo, oven-baked bacon, lettuce and tomato.'] },
        { n: ['Torta de pierna al horno', 'Roast pork torta'], p: '189',
          d: ['Pan de telera tostado con mantequilla, pierna de cerdo marinada al horno, cebolla encurtida, aguacate, alioli y queso manchego.', 'Buttered, toasted telera roll with marinated roast pork leg, pickled onion, avocado, aioli and Manchego cheese.'] },
        { n: ['Croque Madame', 'Croque Madame'], p: '195',
          d: ['Pan brioche, jamón de pierna, queso gruyère, salsa bechamel, mostaza Dijon y huevo estrellado.', 'Brioche, ham, Gruyère cheese, béchamel, Dijon mustard and a fried egg.'] },
        { n: ['Grilled Cheese', 'Grilled Cheese'], p: '195', v: 1,
          d: ['Pan de masa madre, mix de 3 quesos (manchego, gruyère y cheddar), tostado con mantequilla y arúgula. Acompañado de crema de tomate rostizado para chopear.', 'Sourdough with a 3-cheese blend (Manchego, Gruyère and cheddar), butter-toasted, with arugula. Served with roasted tomato soup for dipping.'] },
        { n: ['Sándwich pollo frito', 'Fried chicken sandwich'], p: '195',
          d: ['Pan de masa madre, pollo frito, alioli, arúgula y queso manchego.', 'Sourdough, fried chicken, aioli, arugula and Manchego cheese.'] },
        { n: ['French Dip', 'French Dip'], p: '242', ph: 'french-dip',
          d: ['Pan de masa madre, láminas de res al horno, alioli, arúgula, cebolla caramelizada, mostaza Dijon y queso gruyère, acompañado con los jugos de la carne para chopear.', 'Sourdough with thin-sliced roast beef, aioli, arugula, caramelized onion, Dijon mustard and Gruyère, served with beef jus for dipping.'] },
        { n: ['Focaccia de jamón serrano', 'Serrano ham focaccia'], p: '252',
          d: ['Pan reposado con rebanadas de jamón serrano, queso provolone, mostaza, arúgula fresca y alioli.', 'Focaccia with sliced serrano ham, provolone, mustard, fresh arugula and aioli.'] },
      ]
    },
    {
      id: 'entradas', t: ['Entradas', 'Starters'], s: ['Comidas a partir de la 1 p. m.', 'Lunch & dinner from 1 p.m.'],
      items: [
        { n: ['Mac & cheese', 'Mac & cheese'], p: '94', v: 1,
          d: ['Clásico macarrón con salsa de cheddar y tocino frito con perejil.', 'Classic macaroni in cheddar sauce with fried bacon and parsley.'] },
        { n: ['Coliflor rostizada', 'Roasted cauliflower'], p: '116', v: 1,
          d: ['Al horno con mezcla de aceite de ajo y hierbas, paprika, queso parmesano y alioli.', 'Oven-roasted with garlic-herb oil, paprika, Parmesan and aioli.'] },
        { n: ['Croquetas de jamón serrano', 'Serrano ham croquettes'], p: '126',
          d: ['Esferas empanizadas de salsa bechamel, jamón serrano y cebolla, acompañadas con alioli. 6 piezas.', 'Breaded béchamel, serrano ham and onion croquettes with aioli. 6 pieces.'] },
        { n: ['Dip de alcachofa', 'Artichoke dip'], p: '137', v: 1,
          d: ['Corazón de alcachofa y espinaca, queso parmesano y cebolla a la mantequilla con crutones de ajo.', 'Artichoke hearts and spinach, Parmesan and buttered onion, with garlic croutons.'] },
        { n: ['Burrata', 'Burrata'], p: '230', ph: 'burrata',
          d: ['Servida con aliño de aceite de oliva, reducción de vinagre balsámico, hierbas, tomates cherry y lajas de jamón serrano.', 'Dressed with olive oil, balsamic reduction, herbs, cherry tomatoes and shavings of serrano ham.'] },
        { n: ['Molcajete con chicharrón estilo norteño', 'Guacamole molcajete with northern-style chicharrón'], p: '348',
          d: ['Guacamole de la casa con trozos de chicharrón estilo norteño y cilantro fresco.', 'House guacamole with chunks of northern-style pork crackling and fresh cilantro.'] },
        { n: ['Molcajete con chicharrón de Rib Eye', 'Guacamole molcajete with Rib Eye crackling'], p: '348',
          d: ['Guacamole de la casa con trozos de Rib Eye revolcado en harina de especias y cebolla frita.', 'House guacamole with pieces of Rib Eye tossed in spiced flour, and fried onion.'] },
      ]
    },
    {
      id: 'ensaladas', t: ['Ensaladas', 'Salads'],
      items: [
        { n: ['Ensalada de tomates', 'Tomato salad'], p: '179', v: 1,
          d: ['Mix de lechugas, mezcla de tomates heirloom y tomates uva, aliñados con vinagreta de hierbas y sal de Colima.', 'Mixed greens, heirloom and grape tomatoes, dressed with herb vinaigrette and Colima sea salt.'] },
        { n: ['Ensalada de lechuga asada', 'Grilled lettuce salad'], p: '179', v: 1,
          d: ['Asada al grill, servida con aceite de oliva extra virgen, hierbas, cremoso de Chiapas, queso de cabra en moronas, nuez garapiñada en trozos y aderezo de balsámico dulce.', 'Grilled lettuce with extra-virgin olive oil, herbs, creamy Chiapas cheese, crumbled goat cheese, candied pecans and sweet balsamic dressing.'] },
        { n: ['Ensalada de betabel', 'Beet salad'], p: '195', v: 1,
          d: ['Betabel rostizado al horno, con hierbas, mix de lechugas, arúgula, cremoso de queso Chiapas y vinagreta de balsámico.', 'Oven-roasted beets with herbs, mixed greens, arugula, creamy Chiapas cheese and balsamic vinaigrette.'] },
      ]
    },
    {
      id: 'sopas', t: ['Sopas', 'Soups'],
      items: [
        { n: ['Fideo seco', 'Fideo seco (dry noodle)'], p: '94',
          d: ['Con chipotle y chile ancho, crema, queso Cotija, chicharrón seco, aguacate y cilantro.', 'With chipotle and ancho chile, cream, Cotija cheese, pork crackling, avocado and cilantro.'] },
        { n: ['Crema de tomate rostizado', 'Roasted tomato soup'], p: '94', v: 1,
          d: ['La especial de ELINE: tomate al horno, romero, crema y moronas de queso de cabra.', 'The ELINE special: oven-roasted tomato, rosemary, cream and crumbled goat cheese.'] },
        { n: ['Sopa de cebolla', 'French onion soup'], p: '99',
          d: ['Cebolla caramelizada, hierbas finas y caldo de res, servida con un crutón gratinado con queso gruyère.', 'Caramelized onion, fine herbs and beef broth, with a Gruyère-gratinéed crouton.'] },
      ]
    },
    {
      id: 'tacos', t: ['Tacos', 'Tacos'], img: 'camarones',
      items: [
        { n: ['Taco de coliflor capeada', 'Battered cauliflower taco'], p: '80', v: 1,
          d: ['Coliflor rebozada, cremoso de queso Chiapas, relish de col, zanahoria y espinaca frita.', 'Battered cauliflower, creamy Chiapas cheese, cabbage-carrot relish and fried spinach.'] },
        { n: ['Taco de cecina', 'Cecina taco'], p: '91',
          d: ['Natural, a la plancha, con queso panela asado, acompañado con emulsión de aguacate y brotes frescos.', 'Griddled cured beef with grilled panela cheese, avocado emulsion and fresh sprouts.'] },
        { n: ['Taco de chicharrón grueso', 'Thick chicharrón taco'], p: '94',
          d: ['Trozos carnosos de chicharrón estilo norteño, con salsa verde tatemada, acompañado de chicharrón de queso, emulsión de aguacate y brotes frescos.', 'Meaty chunks of northern-style pork crackling with charred green salsa, crispy cheese, avocado emulsion and fresh sprouts.'] },
        { n: ['Taco de costilla a la cerveza', 'Beer-braised rib taco'], p: '94',
          d: ['Costilla cargada de cerdo reposada en cerveza por 12 horas, y horneada lentamente en sus jugos. Acompañado de chicharrón seco, encurtido de chile manzano con cebolla morada, emulsión de aguacate y brotes frescos.', 'Pork rib marinated in beer for 12 hours and slow-roasted in its juices. With pork crackling, pickled manzano chile and red onion, avocado emulsion and fresh sprouts.'] },
        { n: ['Taco de barbacoa de picaña', 'Picanha barbacoa taco'], p: '104',
          d: ['Horneada lentamente y llevada a la parrilla con mantequilla, acompañado con una base de queso fundido, rajas de la tía Quetita, verduras encurtidas, emulsión de aguacate y brotes frescos.', 'Slow-roasted, then finished on the grill with butter, over melted cheese, with Aunt Quetita’s poblano strips, pickled vegetables, avocado emulsion and fresh sprouts.'] },
      ]
    },
    {
      id: 'fuertes', t: ['Platos fuertes', 'Mains'],
      items: [
        { n: ['Pechuga de pollo en salsa de espinacas', 'Chicken breast in spinach sauce'], p: '231', g: '180 g', ph: 'pechuga',
          d: ['Horneada y bañada con salsa de espinacas y tomate deshidratado, servida con verduras al grill.', 'Oven-baked and topped with spinach and sun-dried tomato sauce, served with grilled vegetables.'] },
        { n: ['Hamburguesa de res', 'Beef burger'], p: '242', g: '150 g',
          d: ['Jugosa carne preparada y sazonada con la receta de casa; servida en pan brioche, cebolla caramelizada, queso cheddar, lechuga fresca, pepinillos y jitomate. Se acompaña con papas a la francesa.', 'Juicy patty seasoned with our house recipe, on a brioche bun with caramelized onion, cheddar, fresh lettuce, pickles and tomato. Served with French fries.'] },
        { n: ['Paccheri al ragú', 'Paccheri al ragù'], p: '242',
          d: ['Pasta de tubo ancho en ragú hecho en casa, queso parmesano y albahaca fresca.', 'Wide tube pasta in house-made ragù with Parmesan and fresh basil.'] },
        { n: ['Risotto de hongos', 'Mushroom risotto'], p: '242', v: 1,
          d: ['Hongos confitados (setas, cremini y portobello), crema, parmesano, ajo y vino blanco.', 'Confit mushrooms (oyster, cremini and portobello), cream, Parmesan, garlic and white wine.'] },
        { n: ['Salmón', 'Salmon'], p: '326', g: '300 g',
          d: ['Lonja de salmón con piel a la plancha, con costra de semillas tostadas, acompañado de verduras al grill o papas cambray.', 'Griddled skin-on salmon fillet with a toasted-seed crust, served with grilled vegetables or baby potatoes.'] },
        { n: ['Ribeye', 'Ribeye'], p: '420', g: '300 g',
          d: ['Al grill con rub de sales y pimientas, servido con verduras al grill.', 'Grilled with a salt-and-pepper rub, served with grilled vegetables.'] },
      ]
    },
    {
      id: 'postres', t: ['Postres', 'Desserts'], img: 'limones',
      items: [
        { n: ['Cheesecake de lavanda', 'Lavender cheesecake'], p: '189',
          d: ['Pastel de queso horneado lentamente con esencia de lavanda y crumble de galleta.', 'Slow-baked cheesecake with lavender essence and cookie crumble.'] },
        { n: ['Pavlova de frutos rojos', 'Berry pavlova'], p: '189', ph: 'pavlova',
          d: ['Crujiente merengue horneado con crema batida y salsa de frutos rojos.', 'Crisp baked meringue with whipped cream and berry sauce.'] },
        { n: ['Brownie', 'Brownie'], p: '189',
          d: ['Con chocolate semiamargo, acompañado de frutos rojos y helado de vainilla.', 'Bittersweet chocolate, served with berries and vanilla ice cream.'] },
        { n: ['Strudel de manzana', 'Apple strudel'], p: '189',
          d: ['Con relleno de manzana y cardamomo, acompañado de helado de vainilla.', 'Apple and cardamom filling, served with vanilla ice cream.'] },
      ]
    },
    {
      id: 'picoteo', t: ['Picoteo', 'Nibbles'],
      items: [
        { n: ['Papas a la francesa', 'French fries'], p: '94', g: '150 g',
          d: ['Sazonadas con paprika y pimientas, queso parmesano y aceite de trufa.', 'Seasoned with paprika and pepper, Parmesan and truffle oil.'] },
        { n: ['Orden de tocino', 'Side of bacon'], p: '95',
          d: ['Rebanadas de tocino crujiente al horno.', 'Crispy oven-baked bacon slices.'] },
        { n: ['Aceitunas sevillanas gordal', 'Gordal Sevillian olives'], p: '158', g: ['11 piezas', '11 pieces'] },
      ]
    },
    {
      id: 'enlatados', t: ['Enlatados', 'Tinned fish & pâté'], img: 'camarones',
      items: [
        { n: ['Paté de Campagne', 'Pâté de Campagne'], p: '170', g: '77 g',
          d: ['Acompañado de mostaza Dijon y alcaparrones. Se acompaña con rebanadas de pan baguette con aceite de ajo.', 'With Dijon mustard and caper berries, served with garlic-oil baguette slices.'] },
        { n: ['Calamar en su tinta', 'Squid in its ink'], p: '249', g: '110 g' },
        { n: ['Sardinas al limón', 'Lemon sardines'], p: '259', g: '85 g' },
        { n: ['Mejillones en escabeche', 'Pickled mussels (escabeche)'], p: '329', g: '110 g' },
      ]
    },
    {
      id: 'extras', t: ['Extras', 'Extras'], list: 1,
      items: [
        [['Jamón', 'Ham'], '32'], [['Huevo', 'Egg'], '36'], [['Queso', 'Cheese'], '42'], [['Frijoles', 'Beans'], '21'],
        [['Crema', 'Cream'], '27'], [['Tocino', 'Bacon'], '32'], [['Guacamole', 'Guacamole'], '37'], [['Aguacate', 'Avocado'], '37'],
        [['Pollo', 'Chicken'], '76'], [['Cecina', 'Cecina (cured beef)'], '76'], [['Chicharrón estilo norteño', 'Northern-style chicharrón'], '76'],
        [['Frutos rojos', 'Berries'], '42'], [['Papas a la francesa', 'French fries'], '42'], [['Helado', 'Ice cream'], '32'],
        [['Salsa bechamel', 'Béchamel sauce'], '32'], [['Salsa holandesa', 'Hollandaise sauce'], '37'], [['Leche vegetal', 'Plant-based milk'], '11'],
      ]
    },
  ],

  /* ───────────── BEBIDAS / DRINKS ───────────── */
  drinks: [
    {
      id: 'casa', t: ['De la casa', 'House specials'],
      items: [
        { n: 'Clericot de Melón con Jazmín', m: '50 ml ALC', p: '$160',
          d: ['Vino fortificado de jazmín, jugo de melón verde, agua mineral Topo Chico y jugo de limón verde.', 'Jasmine fortified wine, honeydew melon juice, Topo Chico mineral water and lime juice.'] },
        { n: 'Margarita Del Valle', m: '75 ml ALC', p: '$180',
          d: ['Tequila Altos Blanco, Italicus, Limoncello, jengibre, toronja, limón verde, sal de guajillo, ralladura de limón real.', 'Tequila Altos Blanco, Italicus, Limoncello, ginger, grapefruit, lime, guajillo salt and lemon zest.'] },
        { n: 'Mimosa de Maracuyá', m: '220 ml', p: '$160',
          d: ['Cinzano Prosecco Pro Spritz, jugo de naranja y jarabe de maracuyá con albahaca.', 'Cinzano Prosecco Pro Spritz, orange juice and passion fruit–basil syrup.'] },
        { n: 'Mezcalita de Tamarindo', m: '55 ml ALC', p: '$160',
          d: ['Mezcal San Cosme, Controy, tamarindo, limón verde, jengibre, hierbabuena y ralladura de limón real.', 'Mezcal San Cosme, Controy, tamarind, lime, ginger, mint and lemon zest.'] },
        { n: 'Michelada ELINE', m: '355 ml ALC', p: '$120',
          d: ['Jugo de jitomate preparado con albahaca, cilantro fresco, apio, Clamato®, toque de habanero.', 'Seasoned tomato juice with basil, fresh cilantro, celery, Clamato® and a touch of habanero.'] },
        { n: 'Spritz de Lemon Grass', m: '130 ml ALC', p: '$170',
          d: ['Jerez Tío Pepe, Saint Germain, cordial de lemon grass, agua mineral Topo Chico, pepino, Cinzano Prosecco Pro Spritz.', 'Tío Pepe sherry, Saint Germain, lemongrass cordial, Topo Chico mineral water, cucumber, Cinzano Prosecco Pro Spritz.'] },
      ]
    },
    {
      id: 'cocteleria', t: ['Coctelería', 'Cocktails'], compact: 1, ph: 'cocteleria',
      items: [
        { n: 'Aperol Spritz', m: '130 ml', p: '$175', d: ['Aperol, Prosecco, agua mineral, naranja', 'Aperol, Prosecco, sparkling water, orange'] },
        { n: 'Aviation', m: '65 ml', p: '$185', d: ['Ginebra, Luxardo, jugo de limón, jarabe de violetas, limón', 'Gin, Luxardo, lime juice, violet syrup, lime'] },
        { n: 'Bloody Mary', m: '45 ml', p: '$145', d: ['Vodka, jugo de limón, petróleo, jugo de tomate, aceitunas, apio, Tajín', 'Vodka, lime juice, “petróleo” sauce blend, tomato juice, olives, celery, Tajín'] },
        { n: 'Boulevardier', m: '90 ml', p: '$230', d: ['Vermouth rosso, Campari, Bourbon, naranja', 'Vermouth rosso, Campari, Bourbon, orange'] },
        { n: 'Bull', m: '45 ml', p: '$170', d: ['Ron añejo, cerveza y jugo de limón', 'Aged rum, beer and lime juice'] },
        { n: 'Carajillo', m: '45 ml', p: '$175', d: ['Licor 43, Espresso', 'Licor 43, espresso'] },
        { n: 'Carajillo con Baileys', m: '45 ml', p: '$175', d: ['Licor 43, Espresso, Baileys', 'Licor 43, espresso, Baileys'] },
        { n: 'Croft Twist (Fino Spritz)', m: '150 ml', p: '$170', d: ['Jerez, eneldo, limón y menta', 'Sherry, dill, lime and mint'] },
        { n: 'Espresso con Baileys', m: '45 ml', p: '$175', d: ['Espresso, Baileys', 'Espresso, Baileys'] },
        { n: 'Espresso Martini', m: '75 ml', p: '$185', d: ['Beefeater, licor de café, carga de espresso', 'Beefeater, coffee liqueur, espresso shot'] },
        { n: 'Frailecillo', m: '45 ml', p: '$175', d: ['Frangelico, Espresso', 'Frangelico, espresso'] },
        { n: 'Gin & Tonic', m: '45 ml', p: '$170', d: ['Ginebra, agua tónica, limón amarillo', 'Gin, tonic water, lemon'] },
        { n: 'Gin & Tonic con Frutos Rojos', m: '45 ml', p: '$195', d: ['Beefeater, agua tónica, frutos rojos', 'Beefeater, tonic water, berries'] },
        { n: 'Gin & Tonic con Cítricos', m: '45 ml', p: '$170', d: ['Beefeater, agua tónica, cítricos', 'Beefeater, tonic water, citrus'] },
        { n: 'Gin & Tonic con Pepino', m: '45 ml', p: '$170', d: ['Beefeater, agua tónica, pepino', 'Beefeater, tonic water, cucumber'] },
        { n: 'Hanky Panky', m: '95 ml', p: '$185', d: ['Vermouth rosso, Ginebra, Fernet Branca, naranja', 'Vermouth rosso, gin, Fernet Branca, orange'] },
        { n: 'Last Word', m: '80 ml', p: '$175', d: ['Ginebra, Chartreuse verde, Luxardo, jugo de limón, limón', 'Gin, green Chartreuse, Luxardo, lime juice, lime'] },
        { n: 'Limoncello Spritz', m: '130 ml', p: '$175', d: ['Limoncello, Prosecco, agua mineral, limón', 'Limoncello, Prosecco, sparkling water, lime'] },
        { n: 'Manhattan', m: '90 ml', p: '$175', d: ['Bourbon, Vermouth rosso, angostura, cereza amarena, naranja', 'Bourbon, vermouth rosso, Angostura, amarena cherry, orange'] },
        { n: 'Margarita tradicional', m: '45 ml', p: '$145', d: ['Tequila, limón, Cointreau, sal, limón', 'Tequila, lime, Cointreau, salt, lime'] },
        { n: 'Martini Seco', m: '60 ml', p: '$175', d: ['Ginebra, Vermouth seco, aceitunas', 'Gin, dry vermouth, olives'] },
        { n: 'Martini Sucio', m: '60 ml', p: '$175', d: ['Ginebra, Vermouth seco, aceitunas, jugo de aceitunas (brine)', 'Dirty Martini: gin, dry vermouth, olives, olive brine'] },
        { n: 'Mezcalitas', m: '55 ml', p: '$160', d: ['San Cosme, Jamaica, frutos rojos o limón', 'San Cosme mezcal, hibiscus, berries or lime'] },
        { n: 'Mimosa', m: '220 ml', p: '$175', d: ['Jugo de naranja, Prosecco Cinzano', 'Orange juice, Cinzano Prosecco'] },
        { n: 'Mojito', m: '45 ml', p: '$145', d: ['Ron blanco, azúcar refinada, hierbabuena, limón, agua mineral', 'White rum, sugar, mint, lime, sparkling water'] },
        { n: 'Naked and Famous', m: '90 ml', p: '$175', d: ['Aperol, Mezcal, Chartreuse amarillo, jugo de limón, naranja', 'Aperol, mezcal, yellow Chartreuse, lime juice, orange'] },
        { n: 'Negroni', m: '90 ml', p: '$230', d: ['Ginebra, Vermouth, Campari, naranja', 'Gin, vermouth, Campari, orange'] },
        { n: 'Old Fashioned', m: '60 ml', p: '$230', d: ['Azúcar mascabado, angostura, Bourbon, naranja', 'Brown sugar, Angostura, Bourbon, orange'] },
        { n: 'Piedra', m: '75 ml', p: '$170', d: ['Tequila, anís, Fernet, jugo de limón y agua mineral', 'Tequila, anise, Fernet, lime juice and sparkling water'] },
        { n: 'Saint Germain Spritz', m: '130 ml', p: '$230', d: ['St. Germain, Prosecco, agua mineral, limón amarillo', 'St. Germain, Prosecco, sparkling water, lemon'] },
        { n: 'Vesper Martini', m: '45 ml', p: '$175', d: ['Ginebra, Vodka, Lillet Blanc, limón', 'Gin, vodka, Lillet Blanc, lemon'] },
      ]
    },
    {
      id: 'destilados', t: ['Destilados', 'Spirits'], s: ['Todos los destilados se sirven en medida de 2 oz', 'All spirits are served as a 2 oz pour'], groups: [
        { t: ['Ron', 'Rum'], items: [['Bacardi Blanco', '$115'], ['Havana Club 7 años', '$170', 'Havana Club 7 years'], ['Matusalem Clásico', '$165'], ['Matusalem Platino Blanco', '$155']] },
        { t: ['Tequila', 'Tequila'], items: [['1800 Blanco', '$190'], ['Cuervo Tradicional Reposado', '$145'], ['Don Julio 70', '$290'], ['Maestro Tequilero Dobel Diamante', '$250'], ['Olmeca Altos Plata', '$180']] },
        { t: ['Mezcal', 'Mezcal'], items: [['400 Conejos', '$195'], ['Montelobos', '$205'], ['Ojo de Tigre', '$215'], ['Unión', '$195']] },
        { t: ['Ginebra', 'Gin'], items: [['Beefeater', '$170'], ['Diega', '$145'], ['Gin de las Californias Nativo', '$150'], ['Larios', '$145'], ['Tanqueray', '$185']] },
        { t: ['Vodka', 'Vodka'], items: [['Absolut Azul', '$135'], ['Smirnoff', '$120']] },
        { t: ['Whisky', 'Whisky'], items: [['Buchanan’s 12', '$260'], ['Bulleit', '$220'], ['Chivas Regal 12', '$250'], ['Jack Daniel’s', '$180'], ['Johnnie Walker etiqueta negra', '$280', 'Johnnie Walker Black Label']] },
        { t: ['Licores', 'Liqueurs'], items: [['Amaretto Disaronno', '$155'], ['Anís Chinchón Dulce', '$125'], ['Aperol', '$155'], ['Baileys Original', '$160'], ['Campari Bitter', '$170'], ['Cinzano Pro Spritz', '$110'], ['Cinzano Rosso', '$125'], ['Controy', '$100'], ['Gran Malo de Tamarindo', '$120'], ['Italicus', '$310'], ['Jerez Tío Pepe', '$155', 'Tío Pepe Sherry'], ['Kahlúa', '$100'], ['Licor 43', '$165'], ['Limoncello Alma Verde', '$185'], ['Martini Extra Dry', '$141'], ['Saint Germain', '$245'], ['Sambuca Vaccari Nero', '$155']] },
      ]
    },
    {
      id: 'vinos', t: ['Vinos', 'Wines'], s: ['Mexicanos, por botella o copa', 'Mexican wines, by the bottle or glass'], wines: [
        { t: ['Tinto', 'Red'], items: [
          ['Vendimias', 'Malbec, Tempranillo', 'Vinícola Santa Elena · Pabellón de Arteaga, Aguascalientes, MX', '$790', ''],
          ['Viñedo San Miguel', 'Syrah', 'Viñedo San Miguel · San Miguel de Allende, Guanajuato, MX', '$998', ''],
          ['Latiendo', 'Malbec, Syrah', 'Viñedo San Miguel · San Miguel de Allende, Guanajuato, MX', '$630', '$145'],
          ['Barricas Selectas', 'Cabernet Sauvignon, Tempranillo, Nebbiolo', 'Espíritus Enológicos · Valle de San Vicente, Baja California, MX', '$890', ''],
          ['Reserva Real', 'Grenache', 'Bodegas Domecq · Valle de Guadalupe, Baja California, MX', '$700', '$155']] },
        { t: ['Rosado', 'Rosé'], items: [
          ['Entresueños', 'Touriga Nacional', 'Vinícola Santa Elena · Pabellón de Arteaga, Aguascalientes, MX', '$770', '$175']] },
        { t: ['Blanco', 'White'], items: [
          ['Jamädi', 'Colombard, Verdejo', 'Viñedo El Refugio · Hidalgo, MX', '$820', '$180'],
          ['Amphora Natural', 'Viognier', 'Vinícola Santa Elena · Pabellón de Arteaga, Aguascalientes, MX', '$950', '']] },
        { t: ['Naranja', 'Orange'], items: [
          ['RGMX Naranja', 'Riesling, Palomino', 'Bodega RGMX · Parras de la Fuente, Coahuila, MX', '$990', '']] },
      ]
    },
    {
      id: 'cerveza', t: ['Cerveza', 'Beer'], groups: [
        { t: ['Cervezas', 'Beers'], items: [['Corona', '$60'], ['Crü Crü IPA', '$105'], ['Crü Crü Lager', '$90'], ['Crü Crü Pale Ale', '$90'], ['Michelob Ultra', '$65'], ['Modelo Especial', '$65'], ['Negra Modelo', '$65'], ['Pacífico', '$60'], ['Stella Artois', '$65']] },
        { t: ['Cervezas sin alcohol', 'Non-alcoholic beers'], items: [['Session IPA - Colima Cero', '$90'], ['Lager Ambar - Colima Cero', '$90']] },
        { t: ['Extras', 'Extras'], items: [['Vaso michelado', '$15', 'Michelada-style glass'], ['Vaso cubano', '$15', 'Cubano-style glass (lime & salt)'], ['Vaso con Clamato®', '$45', 'Glass with Clamato®']] },
      ]
    },
    {
      id: 'cafe', t: ['Café y té', 'Coffee & tea'], groups: [
        { t: ['Caliente', 'Hot'], items: [['Americano / Base Espresso 270 ml', '$45', 'Americano / Espresso-based 270 ml'], ['Americano / Filtro 270 ml · Hasta 3 tazas de refill', '$45', 'Americano / Filter 270 ml · Up to 3 refills'], ['Capuccino 270 ml', '$65', 'Cappuccino 270 ml'], ['Chai Latte 270 ml', '$76'], ['Chocolate caliente 270 ml', '$79', 'Hot chocolate 270 ml'], ['Espresso doble 140 ml', '$50', 'Double espresso 140 ml'], ['Espresso sencillo 70 ml', '$45', 'Single espresso 70 ml'], ['Flat White 190 ml', '$55'], ['Latte 270 ml', '$65'], ['Matcha 270 ml', '$92'], ['Matcha Latte 270 ml', '$92'], ['Moka 270 ml', '$79', 'Mocha 270 ml'], ['Taro Latte 270 ml', '$85'], ['Té 270 ml', '$65', 'Tea 270 ml']] },
        { t: ['Frío', 'Iced'], items: [['Americano / Base Espresso 450 ml', '$45', 'Americano / Espresso-based 450 ml'], ['Chai Latte 450 ml', '$76'], ['Latte 450 ml', '$65'], ['Matcha Latte 450 ml', '$92'], ['Moka 450 ml', '$79', 'Mocha 450 ml'], ['Taro Latte 270 ml', '$85'], ['Té 450 ml', '$65', 'Tea 450 ml']] },
      ]
    },
    {
      id: 'otros', t: ['Otros', 'Soft drinks'], groups: [
        { t: ['Aguas, jugos y refrescos', 'Water, juices & sodas'], items: [['Agua embotellada 600 ml', '$45', 'Bottled water 600 ml'], ['Agua mineral Topo Chico 335 ml', '$48', 'Topo Chico mineral water 335 ml'], ['Jugo de naranja 330 ml', '$47', 'Orange juice 330 ml'], ['Jugo de zanahoria 330 ml', '$47', 'Carrot juice 330 ml'], ['Jugo de toronja 330 ml', '$47', 'Grapefruit juice 330 ml'], ['Naranjada 330 ml', '$55', 'Orangeade 330 ml'], ['Limonada 330 ml', '$55', 'Limeade 330 ml'], ['Refresco 335 ml', '$48', 'Soda 335 ml']] },
        { t: ['Kombucha Umani 355 ml', 'Kombucha Umani 355 ml'], note: ['Hoja Santa · Toronja-Romero · Naranja-Cúrcuma · Hoja de Higo', 'Hoja Santa · Grapefruit-Rosemary · Orange-Turmeric · Fig Leaf'], p: '$85' },
        { t: ['Craft Soda Mexa · Orita 355 ml', 'Mexican Craft Soda · Orita 355 ml'], note: ['Hierbabuena-Limón · Romero-Jamaica · Cola Chida', 'Mint-Lime · Rosemary-Hibiscus · Cola Chida'], p: '$75' },
      ]
    },
  ],

  /* ───────────── NIÑOS / KIDS ───────────── */
  kids: [
    {
      t: ['Desayunos', 'Breakfast'], p: '$125', when: ['Hasta 13:00 hrs', 'Until 1:00 p.m.'],
      inc: ['Cada platillo incluye 1 bebida y 1 plato de fruta chica acompañado con miel y granola.', 'Each dish includes 1 drink and a small fruit plate with honey and granola.'],
      items: [
        { n: ['Huevo revuelto con jamón de pavo', 'Scrambled egg with turkey ham'], d: ['Un huevo con jamón de pavo natural (20 g).', 'One egg with natural turkey ham (20 g).'] },
        { n: ['Molletes con queso manchego', 'Molletes with Manchego cheese'], d: ['Dos rebanadas de baguette con frijoles de la casa y queso manchego gratinado.', 'Two baguette slices with house beans and melted Manchego cheese.'] },
        { n: ['Mini hot cakes', 'Mini pancakes'], d: ['3 mini hot cakes con tocino frito (10 g).', '3 mini pancakes with crispy bacon (10 g).'] },
        { n: ['Sándwich de jamón de pavo con queso manchego', 'Turkey ham & Manchego sandwich'], d: ['Pan de caja con jamón de pavo natural (20 g), queso manchego y aderezo de mayonesa.', 'Sandwich bread with natural turkey ham (20 g), Manchego cheese and mayo.'] },
      ],
      drinks: { t: ['Bebidas a elegir', 'Choose a drink'], items: [['Jugo de naranja', 'Orange juice'], ['Leche', 'Milk'], ['Leche con chocolate', 'Chocolate milk']] }
    },
    {
      t: ['Comidas', 'Lunch'], p: '$150', when: ['A partir de 13:00 hrs', 'From 1:00 p.m.'],
      inc: ['Cada paquete incluye 1 consomé de pollo con verduras chico y 1 naranjada natural chica.', 'Each meal includes a small chicken & vegetable consommé and a small fresh orangeade.'],
      items: [
        { n: ['Pasta con salsa de tomate y queso parmesano', 'Pasta with tomato sauce & Parmesan'], d: ['Espagueti con salsa de tomate y queso parmesano rallado.', 'Spaghetti with tomato sauce and grated Parmesan.'] },
        { n: ['Sábana de pollo a la plancha', 'Grilled chicken breast'], g: '80 g', d: ['Pollo a la plancha con papas a la francesa.', 'Thin grilled chicken with French fries.'] },
        { n: ['Milanesa de pollo', 'Breaded chicken cutlet'], g: '80 g', d: ['Pollo empanizado con papas a la francesa.', 'Breaded chicken with French fries.'] },
        { n: ['Hamburguesa con queso', 'Cheeseburger'], g: '80 g', d: ['Dos mini hamburguesas, queso manchego, aderezo de mayonesa y papas a la francesa.', 'Two mini burgers with Manchego cheese, mayo and French fries.'] },
      ]
    },
  ],
};

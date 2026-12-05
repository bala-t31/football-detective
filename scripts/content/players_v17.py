# Source of the players added through online content in 1.7 (written to website/data/content.json).
P = []
def add(id, name, nat, pos, frm, to, clubs, diff, honours, clues, aka=None, sec=None, wc=False, bdo=0):
    d = {"id": id, "name": name, "nationality": nat, "position": pos, "from": frm, "to": to,
         "careerClubs": clubs, "difficulty": diff, "honours": honours, "clues": clues}
    if aka: d["aka"] = aka
    if sec: d["secondaryPositions"] = sec
    if wc: d["worldCupWinner"] = True
    if bdo: d["ballonDorAwards"] = bdo
    P.append(d)

# ── Still playing (checked December 2026) ──
add("olivier-giroud", "Olivier Giroud", "France", "ST", 2005, None,
    ["Grenoble", "Istres", "Tours", "Montpellier", "Arsenal", "Chelsea", "AC Milan", "Los Angeles FC", "Lille"], "easy",
    ["Won the 2018 World Cup with France."],
    [["position", "A tall target-man striker, strong in the air."],
     ["nationality", "Represented France at international level."],
     ["record", "Became his country's all-time top scorer in 2023."],
     ["milestone", "Won the Puskás Award for a scorpion kick against Crystal Palace."]], wc=True)
add("james-rodriguez", "James Rodríguez", "Colombia", "AM", 2006, None,
    ["Envigado", "Banfield", "Porto", "Monaco", "Real Madrid", "Bayern Munich", "Real Madrid", "Everton", "Al-Rayyan", "Olympiacos", "São Paulo", "Rayo Vallecano", "León", "Minnesota United", "Atlético Nacional"], "easy",
    ["Won the 2016 and 2017 Champions League with Real Madrid."],
    [["position", "A left-footed playmaker with a fierce shot."],
     ["nationality", "Represented Colombia at international level."],
     ["awards", "Won the Golden Boot at the 2014 World Cup."],
     ["milestone", "Scored a chest-and-volley goal against Uruguay that won the Puskás Award."]], aka=["James"])
add("thiago-silva", "Thiago Silva", "Brazil", "CB", 2004, None,
    ["Juventude", "Porto", "Dynamo Moscow", "Fluminense", "AC Milan", "Paris Saint-Germain", "Chelsea", "Fluminense", "Porto"], "easy",
    ["Won the 2021 Champions League with Chelsea."],
    [["position", "A composed, elegant centre-back."],
     ["nationality", "Represented Brazil at international level."],
     ["milestone", "Nearly died from tuberculosis early in his career in Russia."],
     ["clubs", "Captained PSG for years and won the Champions League in his late thirties in London."]])
add("javier-hernandez", "Javier Hernández", "Mexico", "ST", 2006, None,
    ["Guadalajara", "Manchester United", "Real Madrid", "Bayer Leverkusen", "West Ham United", "Sevilla", "LA Galaxy", "Guadalajara", "Atlético Dallas"], "easy",
    ["Won the 2011 and 2013 Premier League with Manchester United."],
    [["position", "A fox-in-the-box striker who lived on the shoulder of defenders."],
     ["nationality", "Represented Mexico at international level."],
     ["record", "His country's all-time top scorer."],
     ["milestone", "Known by a nickname meaning 'little pea'."]], aka=["Chicharito"])
add("radamel-falcao", "Radamel Falcao", "Colombia", "ST", 2005, None,
    ["River Plate", "Porto", "Atlético Madrid", "Monaco", "Manchester United", "Chelsea", "Monaco", "Galatasaray", "Rayo Vallecano", "Millonarios"], "easy",
    ["Won the Europa League in 2011 with Porto and 2012 with Atlético Madrid."],
    [["position", "A predatory, acrobatic centre-forward."],
     ["nationality", "Represented Colombia at international level."],
     ["record", "Scored 17 goals in a single Europa League season."],
     ["milestone", "Nicknamed 'El Tigre'; a knee injury kept him out of the 2014 World Cup."]], aka=["Falcao", "El Tigre"])

# ── Retired ──
add("david-seaman", "David Seaman", "England", "GK", 1982, 2004,
    ["Peterborough United", "Birmingham City", "Queens Park Rangers", "Arsenal", "Manchester City"], "medium",
    ["Won the Premier League and FA Cup double in 1998 and 2002 with Arsenal."],
    [["position", "A goalkeeper famous for his ponytail and moustache."],
     ["nationality", "Represented England at international level."],
     ["milestone", "Was lobbed from near halfway by Nayim in the 1995 Cup Winners' Cup final."],
     ["clubs", "Spent 13 years in north London after joining from QPR in 1990."]], aka=["Safe Hands"])
add("jaap-stam", "Jaap Stam", "Netherlands", "CB", 1992, 2007,
    ["PEC Zwolle", "Cambuur", "Willem II", "PSV Eindhoven", "Manchester United", "Lazio", "AC Milan", "Ajax"], "medium",
    ["Won the treble with Manchester United in 1999."],
    [["position", "A towering, powerful centre-back."],
     ["nationality", "Represented the Netherlands at international level."],
     ["transfer", "Became the world's most expensive defender when he moved to England in 1998."],
     ["milestone", "Was sold to Lazio soon after his autobiography caused a storm."]])
add("marc-overmars", "Marc Overmars", "Netherlands", "W", 1990, 2009,
    ["Go Ahead Eagles", "Willem II", "Ajax", "Arsenal", "Barcelona", "Go Ahead Eagles"], "medium",
    ["Won the 1995 Champions League with Ajax.", "Won the 1998 double with Arsenal."],
    [["position", "A lightning-quick winger."],
     ["nationality", "Represented the Netherlands at international level."],
     ["milestone", "Scored the goal at Old Trafford that swung the 1997-98 title race."],
     ["transfer", "Moved from London to Barcelona in 2000 for a Dutch record fee."]])
add("sami-khedira", "Sami Khedira", "Germany", "CM", 2006, 2021,
    ["VfB Stuttgart", "Real Madrid", "Juventus", "Hertha BSC"], "medium",
    ["Won the 2014 World Cup with Germany.", "Won the 2014 Champions League with Real Madrid."],
    [["position", "A box-to-box midfielder known for his engine."],
     ["nationality", "Represented Germany at international level."],
     ["milestone", "Was injured in the warm-up before the 2014 World Cup final."],
     ["clubs", "Won the league in Germany, Spain and Italy."]], wc=True)
add("leonardo-bonucci", "Leonardo Bonucci", "Italy", "CB", 2005, 2024,
    ["Inter Milan", "Treviso", "Pisa", "Bari", "Juventus", "AC Milan", "Juventus", "Union Berlin", "Fenerbahçe"], "medium",
    ["Won Euro 2020 with Italy.", "Won eight Serie A titles with Juventus."],
    [["position", "A ball-playing centre-back with long-range passing."],
     ["nationality", "Represented Italy at international level."],
     ["international", "Scored the equaliser in the Euro 2020 final at Wembley."],
     ["transfer", "Shocked fans by leaving Turin for Milan in 2017, then returned a year later."]])
add("luca-toni", "Luca Toni", "Italy", "ST", 1994, 2016,
    ["Modena", "Empoli", "Fiorenzuola", "Lodigiani", "Treviso", "Vicenza", "Brescia", "Palermo", "Fiorentina", "Bayern Munich", "Roma", "Genoa", "Juventus", "Al-Nasr", "Fiorentina", "Hellas Verona"], "medium",
    ["Won the 2006 World Cup with Italy."],
    [["position", "A tall centre-forward who celebrated by twisting his hand by his ear."],
     ["nationality", "Represented Italy at international level."],
     ["awards", "Won the European Golden Shoe with 31 league goals in 2006."],
     ["record", "Was Serie A's joint top scorer at 38."]], wc=True)
add("garrincha", "Garrincha", "Brazil", "W", 1953, 1972,
    ["Botafogo", "Corinthians", "Atlético Junior", "Flamengo", "Olaria"], "medium",
    ["Won the 1958 and 1962 World Cups with Brazil."],
    [["position", "A dribbling right winger with unforgettable feints."],
     ["nationality", "Represented Brazil at international level."],
     ["milestone", "Was born with legs that curved in different directions."],
     ["awards", "Was the star of the 1962 World Cup with Pelé injured."]], aka=["Mané Garrincha"], wc=True)
add("juan-sebastian-veron", "Juan Sebastián Verón", "Argentina", "CM", 1994, 2017,
    ["Estudiantes", "Boca Juniors", "Sampdoria", "Parma", "Lazio", "Manchester United", "Chelsea", "Inter Milan", "Estudiantes"], "medium",
    ["Won Serie A with Lazio in 2000.", "Won the 2009 Copa Libertadores with Estudiantes."],
    [["position", "A shaven-headed playmaker with a wide passing range."],
     ["nationality", "Represented Argentina at international level."],
     ["milestone", "Nicknamed 'La Brujita' (the little witch), after his father."],
     ["transfer", "Joined Manchester United in 2001 for a British record fee."]], aka=["Veron", "La Brujita"])
add("pablo-aimar", "Pablo Aimar", "Argentina", "AM", 1996, 2015,
    ["River Plate", "Valencia", "Real Zaragoza", "Benfica", "Johor Darul Ta'zim", "River Plate"], "medium",
    ["Won La Liga with Valencia in 2002 and 2004."],
    [["position", "A slight, gifted number 10."],
     ["nationality", "Represented Argentina at international level."],
     ["milestone", "Was Lionel Messi's childhood idol."],
     ["clubs", "Played in two Champions League finals with Valencia."]])
add("fabien-barthez", "Fabien Barthez", "France", "GK", 1990, 2007,
    ["Toulouse", "Marseille", "Monaco", "Manchester United", "Marseille", "Nantes"], "medium",
    ["Won the 1998 World Cup and Euro 2000 with France.", "Won the 1993 Champions League with Marseille."],
    [["position", "An eccentric goalkeeper who loved to leave his box."],
     ["nationality", "Represented France at international level."],
     ["milestone", "A teammate kissed his bald head before every game at the 1998 World Cup."],
     ["clubs", "Won the European Cup at 21."]], wc=True)
add("samir-nasri", "Samir Nasri", "France", "AM", 2004, 2021,
    ["Marseille", "Arsenal", "Manchester City", "Sevilla", "Antalyaspor", "West Ham United", "Anderlecht"], "medium",
    ["Won the Premier League with Manchester City in 2012 and 2014."],
    [["position", "A technically gifted attacking midfielder."],
     ["nationality", "Represented France at international level."],
     ["milestone", "Was hailed as 'the new Zidane' as a teenager in Marseille."],
     ["transfer", "Left Arsenal for Manchester City in 2011."]])
add("john-obi-mikel", "John Obi Mikel", "Nigeria", "DM", 2004, 2022,
    ["Lyn", "Chelsea", "Tianjin TEDA", "Middlesbrough", "Trabzonspor", "Stoke City", "Kuwait SC"], "medium",
    ["Won the 2012 Champions League with Chelsea.", "Won the 2013 Africa Cup of Nations with Nigeria."],
    [["position", "A holding midfielder who rarely scored."],
     ["nationality", "Represented Nigeria at international level."],
     ["transfer", "Two Premier League giants both claimed to have signed him as a teenager."],
     ["clubs", "Spent 11 years at Stamford Bridge."]], aka=["Mikel", "Obi Mikel"])
add("asamoah-gyan", "Asamoah Gyan", "Ghana", "ST", 2003, 2023,
    ["Liberty Professionals", "Udinese", "Modena", "Rennes", "Sunderland", "Al Ain", "Shanghai SIPG", "Al-Ahli", "Kayserispor", "NorthEast United", "Legon Cities"], "medium",
    [],
    [["position", "A powerful striker with a trademark dance celebration."],
     ["nationality", "Represented Ghana at international level."],
     ["record", "His country's all-time top scorer."],
     ["international", "Missed a last-minute penalty against Uruguay at the 2010 World Cup."]])
add("landon-donovan", "Landon Donovan", "USA", "AM", 1999, 2018,
    ["Bayer Leverkusen", "San Jose Earthquakes", "LA Galaxy", "Bayern Munich", "Everton", "León"], "medium",
    ["Won six MLS Cups."],
    [["position", "A quick attacker who could play wide or up front."],
     ["nationality", "Represented the United States at international level."],
     ["international", "Scored a stoppage-time winner against Algeria at the 2010 World Cup."],
     ["clubs", "Had two loan spells at Goodison Park."]], sec=["W", "ST"])
add("laurent-blanc", "Laurent Blanc", "France", "CB", 1983, 2003,
    ["Montpellier", "Napoli", "Nîmes", "Saint-Étienne", "Auxerre", "Barcelona", "Marseille", "Inter Milan", "Manchester United"], "medium",
    ["Won Euro 2000 with France."],
    [["position", "A cultured centre-back who started out in midfield."],
     ["nationality", "Represented France at international level."],
     ["international", "Scored the first golden goal in World Cup history, in 1998."],
     ["milestone", "Missed the 1998 World Cup final through suspension."]], wc=True)
add("youri-djorkaeff", "Youri Djorkaeff", "France", "AM", 1984, 2006,
    ["Grenoble", "Strasbourg", "Monaco", "Paris Saint-Germain", "Inter Milan", "Kaiserslautern", "Bolton Wanderers", "Blackburn Rovers", "MetroStars"], "medium",
    ["Won the 1998 World Cup and Euro 2000 with France."],
    [["position", "A creative second striker nicknamed 'The Snake'."],
     ["nationality", "Represented France at international level."],
     ["milestone", "His father also played for France."],
     ["clubs", "Scored a famous bicycle kick for Inter against Roma in 1997."]], wc=True)
add("jean-pierre-papin", "Jean-Pierre Papin", "France", "ST", 1984, 1999,
    ["Valenciennes", "Club Brugge", "Marseille", "AC Milan", "Bayern Munich", "Bordeaux", "Guingamp"], "medium",
    ["Won the 1994 Champions League with AC Milan."],
    [["position", "A striker famous for spectacular volleys."],
     ["nationality", "Represented France at international level."],
     ["awards", "Won the Ballon d'Or in 1991."],
     ["record", "Was Ligue 1 top scorer five seasons in a row."]], aka=["JPP"], bdo=1)
add("david-ginola", "David Ginola", "France", "W", 1985, 2002,
    ["Toulon", "Racing Paris", "Brest", "Paris Saint-Germain", "Newcastle United", "Tottenham Hotspur", "Aston Villa", "Everton"], "medium",
    ["Won the 1999 League Cup with Tottenham."],
    [["position", "A flamboyant, long-haired winger."],
     ["nationality", "Represented France at international level."],
     ["awards", "Was voted PFA Player of the Year in 1999."],
     ["clubs", "Starred in Kevin Keegan's Newcastle 'Entertainers'."]])
add("stuart-pearce", "Stuart Pearce", "England", "FB", 1983, 2002,
    ["Coventry City", "Nottingham Forest", "Newcastle United", "West Ham United", "Manchester City"], "medium",
    ["Won the League Cup with Nottingham Forest in 1989 and 1990."],
    [["position", "A ferocious left-back nicknamed 'Psycho'."],
     ["nationality", "Represented England at international level."],
     ["international", "Exorcised a 1990 penalty miss by scoring against Spain at Euro 96."],
     ["clubs", "Spent 12 years at the City Ground."]], aka=["Psycho"])
add("jermain-defoe", "Jermain Defoe", "England", "ST", 2000, 2022,
    ["West Ham United", "Bournemouth", "Tottenham Hotspur", "Portsmouth", "Tottenham Hotspur", "Toronto FC", "Sunderland", "Bournemouth", "Rangers", "Sunderland"], "medium",
    ["Won the 2008 League Cup with Tottenham."],
    [["position", "A sharp, compact finisher."],
     ["nationality", "Represented England at international level."],
     ["record", "Scored five goals in one Premier League game against Wigan in 2009."],
     ["milestone", "Scored 162 Premier League goals."]])
add("joe-cole", "Joe Cole", "England", "AM", 1998, 2018,
    ["West Ham United", "Chelsea", "Liverpool", "Lille", "West Ham United", "Aston Villa", "Coventry City", "Tampa Bay Rowdies"], "medium",
    ["Won three Premier League titles with Chelsea."],
    [["position", "A skilful attacking midfielder who could play wide."],
     ["nationality", "Represented England at international level."],
     ["international", "Scored a looping volley against Sweden at the 2006 World Cup."],
     ["clubs", "Was West Ham's teenage captain before moving across London."]])
add("emile-heskey", "Emile Heskey", "England", "ST", 1995, 2016,
    ["Leicester City", "Liverpool", "Birmingham City", "Wigan Athletic", "Aston Villa", "Newcastle Jets", "Bolton Wanderers"], "medium",
    ["Won a cup treble with Liverpool in 2001."],
    [["position", "A big, unselfish centre-forward."],
     ["nationality", "Represented England at international level."],
     ["international", "Scored in England's 5-1 win in Munich in 2001."],
     ["milestone", "Celebrated by pretending to be a DJ."]])
add("daniel-sturridge", "Daniel Sturridge", "England", "ST", 2006, 2022,
    ["Manchester City", "Chelsea", "Bolton Wanderers", "Liverpool", "West Bromwich Albion", "Trabzonspor", "Perth Glory"], "medium",
    ["Won the Champions League with Chelsea in 2012 and Liverpool in 2019."],
    [["position", "A skilful striker with a dance celebration."],
     ["nationality", "Represented England at international level."],
     ["clubs", "Formed the 'SAS' partnership with Luis Suárez."],
     ["milestone", "Scored a famous last-minute equaliser at Stamford Bridge in 2018."]])
add("ricardo-carvalho", "Ricardo Carvalho", "Portugal", "CB", 1997, 2017,
    ["Porto", "Leça", "Vitória Setúbal", "Alverca", "Porto", "Chelsea", "Real Madrid", "Monaco", "Shanghai SIPG"], "medium",
    ["Won the 2004 Champions League with Porto.", "Won Euro 2016 with Portugal."],
    [["position", "An intelligent, quick centre-back."],
     ["nationality", "Represented Portugal at international level."],
     ["clubs", "Followed José Mourinho to three different clubs."],
     ["clubs", "Partnered John Terry in two title-winning seasons."]])
add("ricardo-quaresma", "Ricardo Quaresma", "Portugal", "W", 2001, 2022,
    ["Sporting CP", "Barcelona", "Porto", "Inter Milan", "Chelsea", "Beşiktaş", "Al-Ahli", "Porto", "Beşiktaş", "Kasımpaşa", "Vitória Guimarães"], "medium",
    ["Won Euro 2016 with Portugal."],
    [["position", "A tricky winger with a showman's streak."],
     ["nationality", "Represented Portugal at international level."],
     ["milestone", "Famous for shooting and crossing with the outside of his foot, the 'trivela'."],
     ["clubs", "Came through the same academy as Cristiano Ronaldo."]])
add("branislav-ivanovic", "Branislav Ivanović", "Serbia", "FB", 2002, 2021,
    ["OFK Beograd", "Lokomotiv Moscow", "Chelsea", "Zenit", "West Bromwich Albion"], "medium",
    ["Won the 2012 Champions League and 2013 Europa League with Chelsea."],
    [["position", "A physical right-back who could also play centre-back."],
     ["nationality", "Represented Serbia at international level."],
     ["milestone", "Headed the winner in the 2013 Europa League final."],
     ["record", "His country's most-capped player."]], sec=["CB"])
add("claudio-caniggia", "Claudio Caniggia", "Argentina", "ST", 1985, 2004,
    ["River Plate", "Hellas Verona", "Atalanta", "Roma", "Benfica", "Boca Juniors", "Dundee", "Rangers", "Qatar SC"], "medium",
    [],
    [["position", "A blond, very fast striker."],
     ["nationality", "Represented Argentina at international level."],
     ["international", "Scored the winner against Brazil at the 1990 World Cup after a Maradona run."],
     ["clubs", "Played in Scotland in his thirties."]], aka=["El Pájaro"])
add("fernando-morientes", "Fernando Morientes", "Spain", "ST", 1993, 2010,
    ["Albacete", "Real Zaragoza", "Real Madrid", "Monaco", "Liverpool", "Valencia", "Marseille"], "medium",
    ["Won three Champions Leagues with Real Madrid."],
    [["position", "A centre-forward famous for his heading."],
     ["nationality", "Represented Spain at international level."],
     ["milestone", "Knocked his parent club out of the Champions League while on loan at Monaco in 2004."],
     ["clubs", "Scored the opening goal of the 2000 Champions League final."]])
add("gaizka-mendieta", "Gaizka Mendieta", "Spain", "CM", 1992, 2008,
    ["Castellón", "Valencia", "Lazio", "Barcelona", "Middlesbrough"], "medium",
    ["Won the 2004 League Cup with Middlesbrough."],
    [["position", "A blond, attacking central midfielder with a long-range shot."],
     ["nationality", "Represented Spain at international level."],
     ["clubs", "Captained Valencia to two Champions League finals."],
     ["transfer", "Moved to Rome in 2001 for a fee that made him one of the world's most expensive players."]])
add("steve-mcmanaman", "Steve McManaman", "England", "W", 1990, 2005,
    ["Liverpool", "Real Madrid", "Manchester City"], "medium",
    ["Won the Champions League with Real Madrid in 2000 and 2002."],
    [["position", "A long-striding, dribbling winger."],
     ["nationality", "Represented England at international level."],
     ["clubs", "Scored a volley in the 2000 Champions League final."],
     ["transfer", "Left Anfield on a free transfer for Spain in 1999."]], aka=["Macca"])
add("paul-ince", "Paul Ince", "England", "CM", 1986, 2007,
    ["West Ham United", "Manchester United", "Inter Milan", "Liverpool", "Middlesbrough", "Wolverhampton Wanderers", "Swindon Town", "Macclesfield Town"], "medium",
    ["Won the Premier League with Manchester United in 1993 and 1994."],
    [["position", "A combative central midfielder nicknamed 'The Guv'nor'."],
     ["nationality", "Represented England at international level."],
     ["international", "Became the first Black player to captain England, in 1993."],
     ["milestone", "Played on with a bandaged, bloodied head against Italy in 1997."]], aka=["The Guv'nor"])
add("jens-lehmann", "Jens Lehmann", "Germany", "GK", 1988, 2011,
    ["Schalke 04", "AC Milan", "Borussia Dortmund", "Arsenal", "VfB Stuttgart", "Arsenal"], "medium",
    ["Won the 2003-04 Premier League unbeaten with Arsenal.", "Won the 1997 UEFA Cup with Schalke."],
    [["position", "A fiery, commanding goalkeeper."],
     ["nationality", "Represented Germany at international level."],
     ["international", "Used a note in his sock during the 2006 World Cup shoot-out against Argentina."],
     ["milestone", "Was the first player sent off in a Champions League final, in 2006."]])
add("oliver-bierhoff", "Oliver Bierhoff", "Germany", "ST", 1986, 2003,
    ["Bayer Uerdingen", "Hamburger SV", "Borussia Mönchengladbach", "Austria Salzburg", "Ascoli", "Udinese", "AC Milan", "Monaco", "Chievo"], "medium",
    ["Won Euro 96 with Germany.", "Won Serie A with AC Milan in 1999."],
    [["position", "A tall striker who was deadly in the air."],
     ["nationality", "Represented Germany at international level."],
     ["international", "Scored the first golden goal in a major final, at Euro 96."],
     ["record", "Was Serie A's top scorer with Udinese in 1998."]])
add("rudi-voller", "Rudi Völler", "Germany", "ST", 1977, 1996,
    ["Kickers Offenbach", "1860 Munich", "Werder Bremen", "Roma", "Marseille", "Bayer Leverkusen"], "medium",
    ["Won the 1990 World Cup with West Germany.", "Won the 1993 Champions League with Marseille."],
    [["position", "A curly-haired, moustached centre-forward."],
     ["nationality", "Represented Germany at international level."],
     ["clubs", "Was nicknamed 'Der Tante Käthe' and became a hero in Rome."],
     ["milestone", "Later coached his country to the 2002 World Cup final."]], aka=["Voller"], wc=True)
add("zvonimir-boban", "Zvonimir Boban", "Croatia", "AM", 1985, 2001,
    ["Dinamo Zagreb", "Bari", "AC Milan", "Celta Vigo"], "medium",
    ["Won the 1994 Champions League with AC Milan."],
    [["position", "An elegant, cerebral playmaker."],
     ["nationality", "Represented Croatia at international level."],
     ["milestone", "Famously kicked a policeman during a riot at a Zagreb match in 1990."],
     ["clubs", "Won four Serie A titles in Milan."]])
add("rustu-recber", "Rüştü Reçber", "Turkey", "GK", 1993, 2012,
    ["Antalyaspor", "Fenerbahçe", "Barcelona", "Beşiktaş"], "medium",
    [],
    [["position", "A goalkeeper known for his eye black and ponytail."],
     ["nationality", "Represented Turkey at international level."],
     ["international", "Was named in the team of the tournament as his country finished third at the 2002 World Cup."],
     ["record", "His country's most-capped player."]], aka=["Rustu", "Rüştü"])
add("shunsuke-nakamura", "Shunsuke Nakamura", "Japan", "AM", 1997, 2022,
    ["Yokohama F. Marinos", "Reggina", "Celtic", "Espanyol", "Yokohama F. Marinos", "Júbilo Iwata", "Yokohama FC"], "medium",
    [],
    [["position", "A left-footed playmaker and free-kick master."],
     ["nationality", "Represented Japan at international level."],
     ["clubs", "Scored a famous free kick against Manchester United in the Champions League in 2006."],
     ["awards", "Was voted Scotland's Player of the Year in 2007."]])
add("dunga", "Dunga", "Brazil", "DM", 1980, 2000,
    ["Internacional", "Corinthians", "Santos", "Vasco da Gama", "Pisa", "Fiorentina", "Pescara", "VfB Stuttgart", "Júbilo Iwata", "Internacional"], "medium",
    ["Won the 1994 World Cup with Brazil."],
    [["position", "A tough, disciplined holding midfielder."],
     ["nationality", "Represented Brazil at international level."],
     ["international", "Lifted the World Cup as captain in 1994."],
     ["milestone", "Later coached his country twice."]], wc=True)
add("julio-cesar", "Júlio César", "Brazil", "GK", 1997, 2018,
    ["Flamengo", "Chievo", "Inter Milan", "Queens Park Rangers", "Toronto FC", "Benfica", "Flamengo"], "medium",
    ["Won the treble with Inter Milan in 2010."],
    [["position", "An agile, athletic goalkeeper."],
     ["nationality", "Represented Brazil at international level."],
     ["international", "Saved two penalties in a 2014 World Cup shoot-out against Chile."],
     ["clubs", "Was Inter's number one under José Mourinho."]], aka=["Julio Cesar"])
add("diego-milito", "Diego Milito", "Argentina", "ST", 1999, 2016,
    ["Racing Club", "Genoa", "Real Zaragoza", "Genoa", "Inter Milan", "Racing Club"], "medium",
    ["Won the treble with Inter Milan in 2010."],
    [["position", "A clinical, intelligent centre-forward."],
     ["nationality", "Represented Argentina at international level."],
     ["clubs", "Scored both goals in the 2010 Champions League final."],
     ["milestone", "Nicknamed 'El Príncipe' for his resemblance to Enzo Francescoli."]], aka=["El Principe"])
add("esteban-cambiasso", "Esteban Cambiasso", "Argentina", "CM", 1996, 2017,
    ["Real Madrid Castilla", "Argentinos Juniors", "Independiente", "River Plate", "Real Madrid", "Inter Milan", "Leicester City", "Olympiacos"], "medium",
    ["Won the treble with Inter Milan in 2010."],
    [["position", "A bald, tireless midfielder who read the game brilliantly."],
     ["nationality", "Represented Argentina at international level."],
     ["international", "Finished a 24-pass move against Serbia and Montenegro at the 2006 World Cup."],
     ["clubs", "Won five Serie A titles in a row in Milan."]], aka=["Cuchu"])
add("javier-saviola", "Javier Saviola", "Argentina", "ST", 1998, 2016,
    ["River Plate", "Barcelona", "Monaco", "Sevilla", "Real Madrid", "Benfica", "Málaga", "Olympiacos", "Hellas Verona", "River Plate"], "medium",
    ["Won the 2006 UEFA Cup with Sevilla."],
    [["position", "A small, quick striker nicknamed 'El Conejo' (the rabbit)."],
     ["nationality", "Represented Argentina at international level."],
     ["awards", "Was the top scorer and best player at the 2001 Under-20 World Cup."],
     ["clubs", "Played for both Barcelona and Real Madrid."]], aka=["El Conejo"])
add("marco-materazzi", "Marco Materazzi", "Italy", "CB", 1991, 2014,
    ["Marsala", "Trapani", "Perugia", "Carpi", "Perugia", "Everton", "Perugia", "Inter Milan", "Chennaiyin FC"], "medium",
    ["Won the 2006 World Cup with Italy.", "Won the treble with Inter Milan in 2010."],
    [["position", "A tough, tall centre-back who scored plenty of goals."],
     ["nationality", "Represented Italy at international level."],
     ["international", "Scored and was headbutted by Zidane in the 2006 World Cup final."],
     ["record", "Scored 12 Serie A goals in one season as a defender."]], wc=True)
add("antonio-di-natale", "Antonio Di Natale", "Italy", "ST", 1996, 2016,
    ["Empoli", "Iperzola", "Varese", "Viareggio", "Empoli", "Udinese"], "medium",
    [],
    [["position", "A small, prolific striker."],
     ["nationality", "Represented Italy at international level."],
     ["record", "Was Serie A's top scorer in 2010 and 2011."],
     ["clubs", "Spent 12 seasons in Udine and turned down Juventus."]], aka=["Totò"])
add("roberto-mancini", "Roberto Mancini", "Italy", "ST", 1981, 2001,
    ["Bologna", "Sampdoria", "Lazio", "Leicester City"], "medium",
    ["Won Serie A with Sampdoria in 1991 and Lazio in 2000."],
    [["position", "A creative, skilful second striker."],
     ["nationality", "Represented Italy at international level."],
     ["clubs", "Formed the 'goal twins' partnership with Gianluca Vialli."],
     ["milestone", "Later managed his country to the Euro 2020 title."]])
add("gianluca-vialli", "Gianluca Vialli", "Italy", "ST", 1980, 1999,
    ["Cremonese", "Sampdoria", "Juventus", "Chelsea"], "medium",
    ["Won the 1996 Champions League with Juventus."],
    [["position", "A powerful, hard-working centre-forward."],
     ["nationality", "Represented Italy at international level."],
     ["clubs", "Won the league with Sampdoria alongside Roberto Mancini."],
     ["milestone", "Became Chelsea's player-manager in 1998."]])
add("fernando-redondo", "Fernando Redondo", "Argentina", "DM", 1985, 2004,
    ["Argentinos Juniors", "Tenerife", "Real Madrid", "AC Milan"], "medium",
    ["Won the Champions League with Real Madrid in 1998 and 2000."],
    [["position", "An elegant, long-haired holding midfielder."],
     ["nationality", "Represented Argentina at international level."],
     ["clubs", "Produced a famous backheel past Henning Berg at Old Trafford in 2000."],
     ["milestone", "Was out injured for over two years after a move to Italy."]])

CLUBS = {
  "Grenoble": "Ligue 2", "Istres": "Ligue 2", "Tours": "Ligue 2", "Envigado": "Categoría Primera A",
  "Minnesota United": "MLS", "Guadalajara": "Liga MX", "Atlético Dallas": "USL Championship",
  "Peterborough United": "EFL League One", "PEC Zwolle": "Eredivisie", "Cambuur": "Eredivisie", "Go Ahead Eagles": "Eredivisie",
  "Treviso": "Serie B", "Bari": "Serie A", "Union Berlin": "Bundesliga", "Modena": "Serie B", "Empoli": "Serie A",
  "Fiorenzuola": "Serie C", "Lodigiani": "Serie C", "Al-Nasr": "UAE Pro League", "Olaria": "Brazilian lower leagues",
  "Johor Darul Ta'zim": "Malaysia Super League", "Toulouse": "Ligue 1", "Lyn": "Eliteserien", "Tianjin TEDA": "Chinese Super League",
  "Kuwait SC": "Kuwait Premier League", "Liberty Professionals": "Ghana Premier League", "Al Ain": "UAE Pro League",
  "Shanghai SIPG": "Chinese Super League", "NorthEast United": "Indian Super League", "Legon Cities": "Ghana Premier League",
  "Strasbourg": "Ligue 1", "Club Brugge": "Belgian Pro League", "Toulon": "Ligue 1", "Toronto FC": "MLS",
  "Tampa Bay Rowdies": "USL Championship", "Newcastle Jets": "A-League", "Leça": "Primeira Liga", "Vitória Setúbal": "Primeira Liga",
  "Kasımpaşa": "Süper Lig", "OFK Beograd": "Serbian SuperLiga", "Lokomotiv Moscow": "Russian Premier League", "Zenit": "Russian Premier League",
  "Dundee": "Scottish Premiership", "Albacete": "La Liga", "Castellón": "Segunda División", "Swindon Town": "EFL League Two",
  "Macclesfield Town": "EFL League Two", "Bayer Uerdingen": "Bundesliga", "Austria Salzburg": "Austrian Bundesliga", "Ascoli": "Serie A",
  "Chievo": "Serie A", "Kickers Offenbach": "2. Bundesliga", "Yokohama F. Marinos": "J1 League", "Reggina": "Serie A",
  "Júbilo Iwata": "J1 League", "Yokohama FC": "J1 League", "Pescara": "Serie B", "Real Madrid Castilla": "Segunda División",
  "Marsala": "Serie C", "Trapani": "Serie C", "Carpi": "Serie C", "Iperzola": "Serie C", "Varese": "Serie C", "Viareggio": "Serie C",
  "Tenerife": "La Liga",
}
CLUB_SHORT = {
  "Minnesota United": "Minnesota", "Atlético Dallas": "Atl. Dallas", "Peterborough United": "Peterborough", "Go Ahead Eagles": "Go Ahead",
  "Johor Darul Ta'zim": "Johor DT", "Liberty Professionals": "Liberty Pros", "NorthEast United": "NorthEast Utd", "Legon Cities": "Legon",
  "Tampa Bay Rowdies": "Tampa Bay", "Newcastle Jets": "Newcastle Jets", "Vitória Setúbal": "Setúbal", "Lokomotiv Moscow": "Lokomotiv",
  "Macclesfield Town": "Macclesfield", "Bayer Uerdingen": "Uerdingen", "Austria Salzburg": "Salzburg", "Kickers Offenbach": "Offenbach",
  "Yokohama F. Marinos": "Yokohama FM", "Real Madrid Castilla": "Castilla", "Shanghai SIPG": "Shanghai SIPG",
}
LEAGUE_SHORT = {"Malaysia Super League": "Malaysia SL", "Kuwait Premier League": "Kuwait PL", "Ghana Premier League": "Ghana PL"}

if __name__ == "__main__":
    import json, sys
    path = sys.argv[1]
    c = json.load(open(path, encoding="utf-8"))
    c["players"] = P
    c["clubs"] = CLUBS
    c["clubShort"] = CLUB_SHORT
    c["leagueShort"] = LEAGUE_SHORT
    from lineups_v17 import L
    c["lineups"] = L
    from transfers_v17 import T
    c["transfers"] = T
    c["rev"] = 2
    json.dump(c, open(path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(len(P), "players")

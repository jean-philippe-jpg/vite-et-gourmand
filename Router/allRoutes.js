import Route from "./Route.js";

//Définir ici vos routes
export const allRoutes = [



    new Route("/", "accueil", "pages/home.html"),
    new Route("/", "accueil", "pages/home.html",[],  ),
new Route("/contact", "contact", "pages/contact.html",[], "pages/js/auth/contact.js"),
new Route("/signin", "signin", "pages/auth/signin.html",[],"pages/js/auth/signin.js"),
new Route("/info-perso", "info-perso", "pages/info-perso.html",[],),
new Route("/signup", "signup", "pages/auth/signup.html",[], "pages/js/auth/signup.js"),
new Route("/menus", "menus", "pages/menus.html",[], "js/menus.js"), 
new Route("/detail-menu", "detail-menu", "pages/detail-menus.html",[], "pages/js/menus.js"),
new Route("/commande", "commande", "pages/commande.html", [], "js/menus.js"),
new Route("/modifier", "modifier", "pages/modifier.html", [], ),
new Route("/detail_commande", "detail", "pages/detail_cmd.html", [], "pages/js/menus.js"),
new Route("/mon-compte", "mon-compte", "pages/moncompte.html", [], "js/moncompte.js"),
new Route("/user", "user", "/pages/user.html", [], "js/user.js"),
new Route("/password", "password", "/pages/auth/init-password.html", [], "pages/js/auth/init-password.js"),

];


//Le titre s'affiche comme ceci : Route.titre - websitename
export const websiteName = "vite et gourmand";
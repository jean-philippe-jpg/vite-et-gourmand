import Route from "./Route.js";

//Définir ici vos routes
export const allRoutes = [

<<<<<<< HEAD
    // new Route("/", "accueil", "/pages/home.html"),

    new Route("/", "accueil", "/pages/home.html",[],  ),
new Route("/contact", "contact", "/pages/contact.html",[], "/js/auth/contact.js"),
new Route("/signin", "signin", "/pages/auth/signin.html",[],"/js/auth/signin.js"),
new Route("/signup", "signup", "/pages/auth/signup.html",[], "/js/auth/signup.js"),
new Route("/menus", "menus", "/pages/menus.html",[], "/js/menus.js"), 
new Route("/detail-menu", "detail-menu", "/pages/detail-menus.html",[], "/js/menus.js"),
new Route("/commande", "commande", "/pages/commande.html", [], "js/menus.js"),
new Route("/user", "user", "/pages/user.html", [], "js/user.js"),

=======
    new Route("/", "accueil", "pages/home.html"),
    new Route("/", "accueil", "pages/home.html",[],  ),
new Route("/contact", "contact", "pages/contact.html",[], "pages/js/auth/contact.js"),
new Route("/signin", "signin", "pages/auth/signin.html",[],"pages/js/auth/signin.js"),
new Route("/signup", "signup", "pages/auth/signup.html",[], "pages/js/auth/signup.js"),
new Route("/menus", "menus", "pages/menus.html",[], "pages/js/auth/menus.js"), 
new Route("/detail-menu", "detail-menu", "pages/detail-menus.html",[], "pages/js/menus.js"),
new Route("/commande", "commande", "pages/commande.html", [], "pages/js/menus.js"),
new Route("/mon-compte", "mon-compte", "pages/moncompte.html", [], "js/moncompte.js"),
>>>>>>> php
];


//Le titre s'affiche comme ceci : Route.titre - websitename
export const websiteName = "vite et gourmand";
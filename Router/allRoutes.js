import Route from "./Route.js";

//Définir ici vos routes
export const allRoutes = [

    new Route("/", "accueil", "php/Views/pages/home.html"),

    new Route("/", "accueil", "php/Views/pages/home.html",[],  ),
new Route("/contact", "contact", "php/Views/pages/contact.html",[], "php/Views/js/auth/contact.js"),
new Route("/signin", "signin", "php/Views/pages/auth/signin.html",[],"php/Views/js/auth/signin.js"),
new Route("/signup", "signup", "php/Views/pages/auth/signup.html",[], "php/Views/js/auth/signup.js"),
new Route("/menus", "menus", "php/Views/pages/menus.html",[], "php/Views/js/auth/menus.js"), 
new Route("/detail-menu", "detail-menu", "php/Views/pages/detail-menus.html",[], "php/Views/js/menus.js"),
new Route("/commande", "commande", "php/Views/pages/commande.html", [], "php/Views/js/menus.js"),
];


//Le titre s'affiche comme ceci : Route.titre - websitename
export const websiteName = "vite et gourmand";
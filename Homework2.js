var Roles;
(function (Roles) {
    Roles[Roles["Admin"] = 1] = "Admin";
    Roles[Roles["Editor"] = 2] = "Editor";
    Roles[Roles["Viever"] = 3] = "Viever";
})(Roles || (Roles = {}));
var Users = [
    {
        id: 25211,
        username: "Mellstr152",
        email: "gsdjgtgqege@gmail.com", //1
        role: 1,
    },
    {
        id: 1124,
        username: "SuperBobr2414",
        email: "gshowhhwfu@gmail.com", //2
        role: 1,
    },
    {
        id: 2125,
        username: "Samosval231",
        email: "weiqehhjsqwhi242@gmail.com", //3
        role: 2,
    },
    {
        id: 312515,
        username: "Sinusit24421",
        email: "wtrujqrwvyquye2312@gmail.com", //4
        role: 3,
    }
];
var result = Users.filter(function (n) { return n.role === 3; });
console.log(result); // вывод 4 обьекта в массиве
var result2 = Users.some(function (n) { return n.id === 2125; });
console.log(result2);

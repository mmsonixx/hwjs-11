//1
const bankAccount = {
  ownerName: 'Іван Петрович',
  accountNumber: 4214150315301975,
  balance: 1000,
    deposit(addMoney) {
    alert(`Сума балансу ${this.balance += addMoney}`)
    },
  withdraw(withdrawMoney) { 
    if (withdrawMoney > this.balance) {
        alert("Недостатньо коштів");
      } else {  alert(`Залишок ${(this.balance -= withdrawMoney)}`);}
       
    },
};


if (confirm("Поповнити рахунок?")) {
    const sum = Number(prompt("Введіть суму поповнення"));
    bankAccount.deposit(sum);
}
if (confirm(`Зняти готівкку? На балансі ${bankAccount.balance}`)) {
    const sum = Number(prompt("Введіть суму зняття"));
    bankAccount.withdraw(sum)
}

//2
const weather = {
  temperature: 10,
  humidity: "45%",
  windSpeed: 5,
    temperature(degree) {
        if (degree < 0) {
          console.log("Температура нижче 0 градусів Цельсія");
        } else {
             console.log("Температура вище або рівна 0 градусів Цельсія");
      }
  },
};
weather.temperature(Number(prompt("Введіть температуру")));

//3

const user = {
  name: 'Sonya',
  email: "sonya@gmail.com",
  password: "5836dF",
    login(checkEmail, checkPassword) {
        if (checkEmail !== this.email || checkPassword !== this.password) {
            console.log('Невірна почта або пароль');
      }
  },
};
const email = prompt("Введіть email").trim();
const password = prompt("Введіть password").trim();
user.login(email, password);

//4

function MovieInfo(title, director, year, rating) {
    this.title = title,
      this.director = director,
      this.year = year,
      this.rating = rating,
      this.movieRatingCheck = function (rating) {
        if (rating > 8) {
          console.log(true);
        } else {
          console.log(false);
        }
      };

}
const movie = new MovieInfo("Сам удома", "Коламбус, Крис", 1990, 8.4);
movie.movieRatingCheck(movie.rating);

const movie2 = new MovieInfo("Твоє ім'я ", "Макото Шінкай", 2016, 7);
movie2.movieRatingCheck(movie2.rating);

const movie3 = new MovieInfo("Шрек", "Адамсон, Ендрю", 2001, 9);
movie3.movieRatingCheck(movie3.rating);


 
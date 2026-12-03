// aarrowed functions
function add(a, b) {
    return a + b;
}

//
const addNumbers = (a, b) => a * b;

const result = a => a / 4;

const geetings = (name) =>
{
    const message = `Hello ${name}`;
    return message;
}

// in react native every component will written like this : 
const App = () => {
    const onPressHandler = () => console.log("Button pressed");
};

//exercise number 3: destructings (it is a way to extract values from arrays or objects and assign them to variables)
// obejct destructing

const user = { name: "NDAYIKEZA", age: 21, gender: "male" };

const { name, age, gender } = user;
console.log(name, gender);

// rename and set dafault values
const { name: userName, age: newAge } = user;

//array destructing(matches by position)
colors = ["red", "green", "blue"];
const [firstColor, secondColor,thirdthColor] = colors;

//in fnction parameters
const userShow = ({ name, age }) => `${name} is ${age} years old`;

//In React Native: props are objects, and useState returns an array:
const Profile = ({ name, age }) => {
    // do something with name and age
}

const [count, setCount] = useState(0);

//3 . Spread and Rest Operators(...)
const a = [1, 2, 3]; //1,2,3
const b = [...a,4,5,6]; //1,2,3,4,5,6

const person = { name: "John", age: 30 };
const newerPerson = { ...person, gender: "male" };

const sum = (...numbers) => numbers.reduce((total, n) => total + n, 0);
sum(1, 2, 3, 4); // 10
const [head, ...tail] = [1, 2, 3, 4]; // head = 1, tail = [2, 3, 4 ]
const { names, ...others } = user;

//in react native : state should never be muted directly. you create a copy with spread1
setTpodos([...todos, newTodo]); // add item
setUser({ ...user, name: "John" }); //update one field

//4.promises

// Promise represents a value that will arrive later, such as th result of a network request. it is in one three states : pending,fulfiled, or rejected
const fetchDate = () =>
    new Promise((resolve,reject) => {
        setTimeout(() => {
            const success = true;
            if (success) resolve({id: 1, name: "John Doe"});
            else reject("Error fetching data");
        }, 2000);
    });

    fetchData()
    .then(data => console.log(data))
    .catch (error => console.error(error))
    .finally(() => console.log("Promise completed"));

//5. Async/Await: is cleaner syntax built on top of Promises. It lets asynchronous code read like synchronous code. It is used with functions that return a Promise. The await keyword can only be used inside an async function.
const loadData = async () => {
    try {
        const data = await fetchData();
        console.log(data);
    } catch (error) {
        console.error("Failed", error.message);
    }
};

loadData();

// key rules:
//await can only be used inside an async function
// an async function always returns a Promise,
    //  even if it doesn't explicitly return one. 
    // If the function returns a value, 
    // the Promise will be resolved with 
    // that value. If the function throws an 
    // error, the Promise will be rejected with 
    // that error.
//wrap await in try/catch to handle errors
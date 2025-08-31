const getData = () => {
    return [
        {
            rank: 1,
            title: "The Wizard of Oz",
            rating: 4,
            attendance: getArr(40),
            revenue: getArr(20)
        },
        {
            rank: 2,
            title: "Citizen Kane",
            rating: 5,
            attendance: getArr(40),
            revenue: getArr(20)
        },
        {
            rank: 3,
            title: "The Godfather",
            rating: 5,
            attendance: getArr(40),
            revenue: getArr(20)
        },
        {
            rank: 4,
            title: "Metropolis",
            rating: 4,
            attendance: getArr(40),
            revenue: getArr(20)
        },
        {
            rank: 5,
            title: "Singing' in the Rain",
            rating: 2,
            attendance: getArr(40),
            revenue: getArr(20)
        },
        {
            rank: 6,
            title: "Casablanca",
            rating: 3,
            attendance: getArr(40),
            revenue: getArr(20)
        },
        {
            rank: 7,
            title: "Alien",
            rating: 5,
            attendance: getArr(40),
            revenue: getArr(20)
        },
        {
            rank: 8,
            title: "Vertigo",
            rating: 2,
            attendance: getArr(40),
            revenue: getArr(20)
        },
        {
            rank: 9,
            title: "Gone with the Wind",
            rating: 4,
            attendance: getArr(40),
            revenue: getArr(20)
        },
        {
            rank: 10,
            title: "Chinatown",
            rating: 2,
            attendance: getArr(40),
            revenue: getArr(20)
        }
    ];
};
const getArr = (len) => {
    let arr = [];
    for (let i = 0; i < len; i++) {
        arr.push(Math.round(Math.random() * 100));
    }
    return arr;
};
export const data = getData();

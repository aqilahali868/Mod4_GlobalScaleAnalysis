//Intro to Earth Engine & Javascript Basics

// comments - what the code does

//Workflow: Imports -> Analysis -> Results

print ('Hello World');
print ('Hello World 2'); //string data
print(42); //numerical data

// Variables 'var' are used to store objects
var the_answer = 42; //number
print(the_answer); //Object oriented programming (giving names to numerical variables)

var name_person = 'nick';
print(name_person);

var city_US = 'San Francisco';
print(city_US);

var population_SF = 873965;
print(population_SF);
print('The value for the popualtion variable is:', population_SF);

var cities_AU = ['Brisbae', 'Sydney', 'Adelaide'];
print(cities_AU);

//Java Script type: dictionary
var cityData = {
  'city': 'Brisbane',
  'cords': [-12.1, 37.7],
  'population' : 20000
};
print(cityData);

//Functions - a way to reuse code and make it easier to read
var my_hello_function = function(string) {
  return 'Hello ' + string + '!';
};
print(my_hello_function('world'));

// Functions: buffer, dissolve, convexHull, reduce, filter, add, map, compute 

//Computing with Earth Engine
var a = 1;
var b = 2;
var result = a + b ;
print (result, 'Javascript way'); // computing using Javascript

var result= ee.Number(a).add(b);
// data first (e.g., a) then function .add -  adds first value to teh second (b)
print(result, 'Earth Engine way'); // computing using Earth Engine

//lists numbers in sequence between given values, in intervals of x = 5
var yearList = ee.List.sequence(1980, 2020, 5);
print(yearList)

var yearList2 = ee.List.sequence(1980, 2025, 10);
print(yearList2)









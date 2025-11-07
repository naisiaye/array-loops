const zoo =['Dog','Cat','Cow'];
zoo.push('bunny', 'flamingo');
zoo.unshift('alligator','elephant');
zoo.pop();
zoo.shift();

for(const i = 0; i < zoo.length; i ++){
    console.log('ZOO:', zoo);
}
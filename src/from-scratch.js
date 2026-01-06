const makeIdFunc = () => {
  let count = 0

  return () => {
    count += 1
    return count;
  }
}

const makePasswordChecker = (correctPassword) => {
  let attempts = 0

  return (guess) => {
    if (attempts >= 3) {
      return "Account locked"
    }

    if (guess === correctPassword) {
      return true;
    }

    attempts++
    return false;
  }
}


const makeMultiplier = (multiplier) => {
  return (numbers) => {
    return numbers.map(num => num * multiplier)
  }
}

const makeFilterByLength = (maxLength) => {
  return (strings) => {
    return strings.filter(str => str.length <= maxLength)
  }
}


const makeGradeTracker = () => {
  const grades = []

  return {
    addGrade(grade) {
      if (grade < 0 || grade > 100) return false
      grades.push(grade)
      return true
    },
    getAverage() {
      if (grades.length === 0) return 0;
      const sum = grades.reduce((total, g) => total + g, 0);
      return sum / grades.length;
    }
  }
}

const makeShoppingList = () => {
  const items = []

  return {
    getItems() {
      return [...items]
    },

    addItem(item) {
      items.push(item)
      console.log(`${item} successfully added! Now you have ${items.length} item(s).`);
      return items.length;
    },

    removeItem(item) {
      const index = items.indexOf(item)

      if (index === -1) {
        console.log(`${item} not found.`)
        return false;
      }

      items.splice(index, 1);
      console.log(`${item} successfully removed. You now have ${items.length} item(s).`);
      return true;
    }
  }
}


module.exports = {
  makeIdFunc,
  makePasswordChecker,
  makeMultiplier,
  makeFilterByLength,
  makeGradeTracker,
  makeShoppingList,
};

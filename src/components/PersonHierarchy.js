class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    return `Hello, my name is ${this.name}.`;
  }
}

class Student extends Person {
  constructor(name, age, major) {
    super(name, age);
    this.major = major;
  }

  greet() {
    return `${super.greet()} I'm studying ${this.major}.`;
  }
}

class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  greet() {
    return `${super.greet()} I teach ${this.subject}.`;
  }
}

export default function PersonHierarchy() {
  const people = [
    new Person("Alex Johnson", 30),
    new Student("Emma Watson", 20, "Computer Science"),
    new Teacher("Dr. James Wilson", 45, "Mathematics"),
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-center">
        Person Class Hierarchy
      </h1>

      <div className="space-y-4">
        {people.map((p, i) => (
          <div key={i} className="bg-white shadow p-6 rounded-xl">
            <h2 className="text-lg font-semibold">{p.name}</h2>
            <p>Age: {p.age}</p>
            <p className="italic text-gray-600">{p.greet()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

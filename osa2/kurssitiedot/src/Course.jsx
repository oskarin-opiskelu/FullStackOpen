const Header = ({course}) => {
    return (
        <h2>{course.name}</h2>
    )
}

const Content = ({ parts }) => (
    <div>
        {parts.map(part =>
            <Part key={part.id} name={part.name} exercises={part.exercises} />
        )}
    </div>
)

const Part = ({ name, exercises }) => {
return (
    <p>
    {name} {exercises}
    </p>
)
}

const Total = ({parts}) => {
    const total = parts.reduce((sum, part) => sum + part.exercises, 0)
    return (
        <b>total of {total} exercises</b>
    )
}

const Course = ({ courses }) => {
    return (
        <>
        <div><h1>Web development curriculum</h1></div>
        {courses.map(course =>
            <div key={course.id}>
                <Header course={course} />
                <Content parts={course.parts} />
                <Total parts={course.parts} />
            </div>
        )}
        </>
    )
}

export default Course
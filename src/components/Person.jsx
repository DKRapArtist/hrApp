const Person = (props) => {
  return (
    <>
      <section className="person">
        <p>{props.name}</p>
        <p>{props.title}</p>
        <p>{props.salary}</p>
        <p>{props.phone}</p>
        <p>{props.email}</p>
        <p>{props.animal}</p>
      </section>
    </>
  );
};

export default Person;

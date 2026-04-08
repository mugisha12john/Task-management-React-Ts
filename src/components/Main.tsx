import List from "./List";

export default function Main() {
  return (
    <div>
      <main className="flex justify-center items-center mt-10">
        <form className="shadow-xl/30 w-1/3 border rounded-full  flex justify-center items-center">
          <input
            type="text"
            placeholder="Add todo..."
            className="placeholder:text-black h-10 m-2 w-full outline-0"
          />
          <button className="bg-[#009097] w-10 h-10 ml-auto cursor-pointer  text-white rounded-full font-bold text-3xl ">
            +
          </button>
        </form>
      </main>
      <section className="flex justify-center flex-col items-center">
        <List />
      </section>
    </div>
  );
}

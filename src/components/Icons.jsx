import { FaReact, FaNodeJs } from "react-icons/fa";
import { SiMongodb, SiMysql, SiSpringboot } from "react-icons/si";

function Icons() {
  return (
    <div className="flex gap-10 text-5xl">
      <FaReact />
      <FaNodeJs />
      <SiMongodb />
      <SiMysql />
      <SiSpringboot />
      <div>{"  "}</div>
    </div>
  );
}

export default Icons;
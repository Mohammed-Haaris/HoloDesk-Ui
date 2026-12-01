/** @format */

import "./App.css";
import { HUDheader } from "./components/HUDheader";

function App() {
  return (
    <>
      <div className="min-h-screen pt-5 flex flex-col bg-[#050910] text-cyan-600">
        {/* header of UI */}
        <HUDheader />
        {/* main content area */}
        <section className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
          <div className="bg-[#0B1220] border border-cyan-900/60 rounded-xl p-5">
            Hello world
          </div>
          <div className="bg-[#0B1220] border border-cyan-900/60 rounded-xl p-5">
            Hello world
          </div>
          <div className="bg-[#0B1220] border border-cyan-900/60 rounded-xl p-5">
            Hello world
          </div>
          <div className="bg-[#0B1220] border border-cyan-900/60 rounded-xl p-5">
            Hello world
          </div>
          <div className="bg-[#0B1220] border border-cyan-900/60 rounded-xl p-5">
            Hello world
          </div>
          <div className="bg-[#0B1220] border border-cyan-900/60 rounded-xl p-5">
            command
          </div>
        </section>

        {/* command line interface */}
        <section className="px-6 py-4 bg-[#0B1220] border border-cyan-900/60 rounded-2xl">
          <h1>Command Line</h1>
        </section>
      </div>
    </>
  );
}

export default App;

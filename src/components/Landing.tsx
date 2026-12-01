import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-copy">
            <div className="landing-intro">
              <h2>Hello! I'm</h2>
              <h1>
                KHADIJA
                <br />
                <span>ASIM</span>
              </h1>
            </div>
            <div className="landing-info">
              <h3>Senior Software</h3>
              <h2 className="landing-info-h2">
                <div className="landing-h2-info">Developer</div>
              </h2>
            </div>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;

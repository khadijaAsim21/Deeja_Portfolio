import { useEffect, useRef, type MouseEvent } from "react";
import gsap from "gsap";
import { setAllTimeline, setProfileImageTimeline } from "./utils/GsapScroll";

const ProfileImage = () => {
  const imageContainer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const animations = gsap.context(() => {
      setProfileImageTimeline();
      setAllTimeline();
    });

    return () => animations.revert();
  }, []);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 8;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 6;
    event.currentTarget.style.setProperty("--profile-x", `${x}px`);
    event.currentTarget.style.setProperty("--profile-y", `${y}px`);
  };

  const resetParallax = () => {
    imageContainer.current?.style.setProperty("--profile-x", "0px");
    imageContainer.current?.style.setProperty("--profile-y", "0px");
  };

  return (
    <div className="profile-image">
      <div
        className="profile-image-parallax"
        ref={imageContainer}
        onMouseMove={handleMouseMove}
        onMouseLeave={resetParallax}
      >
        <img
          className="profile-image-photo"
          src="/images/profile.jpg"
          alt="Khadija Asim"
        />
      </div>
    </div>
  );
};

export default ProfileImage;

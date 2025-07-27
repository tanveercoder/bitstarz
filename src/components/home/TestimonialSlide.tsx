import { casinoAwards } from "../../data/casinoAwards";
import { testimonials } from "../../data/testimonialsData";

const TestimonialSlide = () => {
  return (
    <div className="mx-0 my-auto w-full px-0 py-[45px]">
      <div className="flex flex-col items-start justify-start w-full">
        <h2 className=" text-white mb-4 font-Montserrat font-extrabold text-[42px]">
          What Our Players Say
        </h2>
        <div className="w-full max-w-[1680px] relative overflow-hidden">
          <div
            className="bg-[linear-gradient(90deg,#1b1928_5%,rgba(27,25,40,.64)_50%,rgba(27,25,40,0)_90%)]
                        h-full w-[20%] absolute top-0 left-0"
          ></div>
          <div
            className="bg-[linear-gradient(90deg,#1b1928_5%,rgba(27,25,40,.64)_50%,rgba(27,25,40,0)_90%)]
                        h-full w-[20%] absolute top-0 right-0"
          ></div>
          <div className="flex w-full  space-x-4 animate-testimonial-slide">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="flex flex-col items-center  flex-shrink-0  w-[250px]        
                bg-[hsla(0,0%,100%,.05)] rounded-[10px] text-white text-[14px] 
                font-normal leading-[1.5] text-center px-[25px] pt-[35px] pb-[20px]  "
              >
                <ul className="flex justify-center mb-2">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <li key={i} className="inline-block text-yellow-400">
                      ⭐
                    </li>
                  ))}
                </ul>
                <p className="text-white text-[14px] font-normal leading-[1.5] text-center mt-[20px] mb-[40px]">
                  {testimonial.text}
                </p>
                <div className="flex items-center justify-center mt-auto gap-3 ">
                  <img
                    src={testimonial.flag}
                    alt={`${testimonial.name}'s country flag`}
                    className="w-6 h-6 rounded-[50px] mr-3"
                  />
                  <p className="text-gray-300 ">{testimonial.name}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex mt-[20px] relative space-x-4 animate-award-slide">
            {casinoAwards.map((award, index) => (
              <a
                href={award.link}
                key={index}
                className="w-[317px] overflow-hidden h-[150px] flex justify-center items-center 
                  bg-[linear-gradient(hsla(0,0%,100%,.05),hsla(0,0%,100%,0))] rounded-[10px] mr-[10px] "
              >
                <img
                  src={award.img}
                  alt={award.name}
                  className="align-middle max-w-full h-auto max-h-[60px] overflow-clip"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialSlide;

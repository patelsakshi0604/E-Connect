import { testimonials } from '../../data/testimonials';
import { Button } from '../common/Button';
import { SmartImage } from '../common/SmartImage';
import { useAuth } from '../../context/AuthContext';

export function Testimonials() {

  const { user, openAuth } = useAuth();

  return (
    <>
    <section className="bg-gradient-to-br from-indigo-500 via-purple-600 to-blue-900 py-16">
      <div className="container mx-auto p-6">
        <div className="flex flex-col lg:flex-row items-start gap-6">
          <div className="text-white lg:w-1/3 text-left flex flex-col justify-center items-center lg:items-start">
            <h1 className="text-4xl font-bold text-center lg:text-left">Don’t just take our word for it!</h1>
            <p className="mt-4 text-lg text-center lg:text-left">
              We have already connected mentees and mentors, improving their work ethics, personal development, and overall growth.
            </p>
            {!user && (
              <Button onClick={() => openAuth('signup')} className="mt-6">Sign up</Button>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 lg:w-2/3">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-lg flex items-start text-left transform transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl"
              >
                <SmartImage
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full mr-4 object-cover shrink-0"
                />
                <div>
                  <h2 className="text-xl font-bold">{testimonial.name}</h2>
                  <p className="text-gray-600">{testimonial.role}</p>
                  <p className="text-gray-800 mt-2">&ldquo;{testimonial.text}&rdquo;</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
        </>
  );
}

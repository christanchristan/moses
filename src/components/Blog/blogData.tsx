// Replace the placeholder text below with your own.
const company = "Your Company";

const values = [
  {
    title: "Clear communication",
    text: "You always know what we’re working on, what it costs and when it will be ready.",
  },
  {
    title: "Careful work",
    text: "We test what we build and fix problems before they reach your customers.",
  },
  {
    title: "Long-term support",
    text: "We stay available after launch to help you improve and grow.",
  },
];

export default function AboutUs() {
  return (
    <section id="about" className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-5xl">
        <h2 className="max-w-2xl text-4xl font-semibold tracking-tight text-gray-900 dark:text-white md:text-5xl">
          About {company}
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-600 dark:text-gray-300">
          We’re a small team that builds websites and software for growing
          businesses. We turn your ideas into products that are simple to use
          and easy to maintain.
        </p>

        <dl className="mt-14 border-t border-gray-200 dark:border-gray-700">
          {values.map((value) => (
            <div
              key={value.title}
              className="grid gap-2 border-b border-gray-200 py-6 dark:border-gray-700 md:grid-cols-3 md:gap-8"
            >
              <dt className="text-lg font-medium text-gray-900 dark:text-white">
                {value.title}
              </dt>
              <dd className="leading-7 text-gray-600 dark:text-gray-300 md:col-span-2">
                {value.text}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
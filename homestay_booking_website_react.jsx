export default function HomestayBookingWebsite() {
  const rooms = [
    {
      name: 'Deluxe Mountain Room',
      price: 'RM220 / night',
      image:
        'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop',
      description: 'Elegant room with mountain-inspired interior and premium comfort.',
    },
    {
      name: 'Family Suite',
      price: 'RM350 / night',
      image:
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop',
      description: 'Spacious suite perfect for families and group stays.',
    },
    {
      name: 'Luxury Studio',
      price: 'RM280 / night',
      image:
        'https://images.unsplash.com/photo-1505692952047-1a78307da8f2?q=80&w=1200&auto=format&fit=crop',
      description: 'Modern luxury studio with relaxing ambiance and stylish design.',
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = new FormData(e.target);

    const name = form.get('name');
    const email = form.get('email');
    const checkIn = form.get('checkIn');
    const checkOut = form.get('checkOut');
    const room = form.get('room');
    const guests = form.get('guests');
    const request = form.get('request');

    const message = `Hello Kinabalu Homestay,%0A%0AI would like to make a reservation.%0A%0AName: ${name}%0AEmail: ${email}%0ACheck-In: ${checkIn}%0ACheck-Out: ${checkOut}%0ARoom: ${room}%0AGuests: ${guests}%0ASpecial Request: ${request}`;

    window.open(`https://wa.me/60123456789?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-neutral-100 text-neutral-800">
      {/* Hero Section */}
      <section
        className="relative h-[90vh] bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1600&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white">
          <h1 className="mb-4 text-5xl font-bold md:text-7xl">
            Kinabalu Homestay
          </h1>
          <p className="max-w-2xl text-lg md:text-2xl">
            Your Comfort, Our Destiny
          </p>

          <a
            href="#booking"
            className="mt-8 rounded-2xl bg-white px-8 py-4 text-lg font-semibold text-black shadow-2xl transition hover:scale-105"
          >
            Book Now
          </a>
        </div>
      </section>

      {/* About */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <img
            src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop"
            alt="Homestay"
            className="rounded-3xl shadow-2xl"
          />

          <div>
            <h2 className="mb-6 text-4xl font-bold">Luxury Stay Experience</h2>
            <p className="mb-4 text-lg leading-relaxed text-neutral-600">
              Welcome to Kinabalu Homestay — a premium and peaceful place designed
              for travelers, families, and guests seeking comfort like a luxury
              hotel with the warmth of home.
            </p>

            <p className="text-lg leading-relaxed text-neutral-600">
              Enjoy beautiful rooms, relaxing spaces, and easy online reservation
              for your next stay.
            </p>
          </div>
        </div>
      </section>

      {/* Rooms */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <h2 className="text-4xl font-bold">Our Rooms</h2>
            <p className="mt-3 text-neutral-500">
              Choose the perfect room for your stay.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {rooms.map((room) => (
              <div
                key={room.name}
                className="overflow-hidden rounded-3xl bg-neutral-50 shadow-xl transition hover:-translate-y-2"
              >
                <img
                  src={room.image}
                  alt={room.name}
                  className="h-64 w-full object-cover"
                />

                <div className="p-6">
                  <h3 className="text-2xl font-bold">{room.name}</h3>
                  <p className="mt-2 text-neutral-600">{room.description}</p>

                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-xl font-semibold text-black">
                      {room.price}
                    </span>

                    <a
                      href="#booking"
                      className="rounded-xl bg-black px-5 py-3 text-white transition hover:bg-neutral-700"
                    >
                      Reserve
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold">Amenities</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-4">
          {[
            'Free WiFi',
            'Air Conditioning',
            'Smart TV',
            'Free Parking',
            'Hot Shower',
            'Kitchen Access',
            '24/7 Support',
            'Scenic View',
          ].map((item) => (
            <div
              key={item}
              className="rounded-2xl bg-white p-6 text-center shadow-lg"
            >
              <p className="text-lg font-semibold">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Booking Form */}
      <section id="booking" className="bg-black py-20 text-white">
        <div className="mx-auto max-w-3xl rounded-3xl bg-neutral-900 p-8 shadow-2xl md:p-12">
          <div className="mb-10 text-center">
            <h2 className="text-4xl font-bold">Make Reservation</h2>
            <p className="mt-3 text-neutral-400">
              Fill in your details and reserve your stay.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="grid gap-6">
            <div className="grid gap-6 md:grid-cols-2">
              <input
                name="name"
                type="text"
                placeholder="Full Name"
                required
                className="rounded-2xl border border-neutral-700 bg-neutral-800 p-4 outline-none focus:border-white"
              />

              <input
                name="email"
                type="email"
                placeholder="Email Address"
                required
                className="rounded-2xl border border-neutral-700 bg-neutral-800 p-4 outline-none focus:border-white"
              />
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <input
                name="checkIn"
                type="date"
                required
                className="rounded-2xl border border-neutral-700 bg-neutral-800 p-4 outline-none focus:border-white"
              />

              <input
                name="checkOut"
                type="date"
                required
                className="rounded-2xl border border-neutral-700 bg-neutral-800 p-4 outline-none focus:border-white"
              />
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <select name="room" className="rounded-2xl border border-neutral-700 bg-neutral-800 p-4 outline-none focus:border-white">
                <option>Deluxe Mountain Room</option>
                <option>Family Suite</option>
                <option>Luxury Studio</option>
              </select>

              <input
                name="guests"
                type="number"
                placeholder="Guests"
                min="1"
                required
                className="rounded-2xl border border-neutral-700 bg-neutral-800 p-4 outline-none focus:border-white"
              />
            </div>

            <textarea
              name="request"
              placeholder="Special Request"
              rows="4"
              className="rounded-2xl border border-neutral-700 bg-neutral-800 p-4 outline-none focus:border-white"
            />

            <button
              type="submit"
              className="rounded-2xl bg-white py-4 text-lg font-bold text-black transition hover:scale-[1.02]"
            >
              Confirm Reservation
            </button>
          </form>
        </div>
      </section>

      {/* Contact */}
      <footer className="bg-neutral-950 px-6 py-10 text-center text-neutral-400">
        <h3 className="text-2xl font-bold text-white">Kinabalu Homestay</h3>
        <p className="mt-3">Sabah, Malaysia</p>
        <p className="mt-1">Phone: +60 12-345 6789</p>
        <p className="mt-1">Email: booking@kinabaluhomestay.com</p>

        <div className="mt-6 border-t border-neutral-800 pt-6 text-sm">
          © 2026 Kinabalu Homestay. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

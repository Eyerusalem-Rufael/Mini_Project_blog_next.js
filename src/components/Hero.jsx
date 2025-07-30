import Image from 'next/image';

export default function Hero() {
  return (
    <header className="w-full">
      <Image
        src="/images/tarik-haiga-BxELNNMN88Y-unsplash.jpg"
        alt="hacker"
        width={1920}
        height={500}
        className="w-full object-cover"
        priority
      />
    </header>
  );
}

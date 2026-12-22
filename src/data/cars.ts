// Cars suggested on the "cars to drive" request form. Availability varies by destination and season; free text is always accepted.
type C = { name: string; area: string };
const k = (area: string, names: string[]): C[] => names.map((name) => ({ name, area }));

export const cars: { group: string; items: C[] }[] = [
  {
    group: 'Sports and supercars',
    items: [
      ...k('Ferrari', ['Ferrari 296 GTB', 'Ferrari 12Cilindri', 'Ferrari SF90 Stradale']),
      ...k('Lamborghini', ['Lamborghini Revuelto', 'Lamborghini Temerario', 'Lamborghini Huracán']),
      ...k('McLaren', ['McLaren 750S', 'McLaren Artura']),
      ...k('Porsche', ['Porsche 911 Turbo S', 'Porsche 911 GT3', 'Porsche 911 Carrera']),
      ...k('Aston Martin', ['Aston Martin Vantage']),
      ...k('Mercedes-AMG', ['Mercedes-AMG GT 63']),
    ],
  },
  {
    group: 'Grand tourers and convertibles',
    items: [
      ...k('Rolls-Royce', ['Rolls-Royce Spectre', 'Rolls-Royce Dawn']),
      ...k('Bentley', ['Bentley Continental GT', 'Bentley Continental GTC']),
      ...k('Aston Martin', ['Aston Martin DB12', 'Aston Martin DB12 Volante']),
      ...k('Ferrari', ['Ferrari Roma Spider']),
      ...k('Mercedes-AMG', ['Mercedes-AMG SL 63']),
      ...k('Porsche', ['Porsche 911 Cabriolet']),
    ],
  },
  {
    group: 'Luxury saloons',
    items: [
      ...k('Rolls-Royce', ['Rolls-Royce Phantom', 'Rolls-Royce Ghost']),
      ...k('Bentley', ['Bentley Flying Spur']),
      ...k('Mercedes', ['Mercedes-Maybach S-Class', 'Mercedes-Benz S-Class', 'Mercedes-Benz E-Class']),
      ...k('BMW', ['BMW 7 Series', 'BMW i7']),
      ...k('Porsche', ['Porsche Panamera', 'Porsche Taycan']),
    ],
  },
  {
    group: 'Luxury SUVs',
    items: [
      ...k('Rolls-Royce', ['Rolls-Royce Cullinan']),
      ...k('Bentley', ['Bentley Bentayga']),
      ...k('Lamborghini', ['Lamborghini Urus']),
      ...k('Ferrari', ['Ferrari Purosangue']),
      ...k('Aston Martin', ['Aston Martin DBX707']),
      ...k('Mercedes', ['Mercedes-AMG G 63', 'Mercedes-Maybach GLS']),
      ...k('Land Rover', ['Range Rover', 'Range Rover Sport', 'Defender']),
      ...k('Porsche', ['Porsche Cayenne']),
      ...k('BMW', ['BMW X7']),
      ...k('Mercedes', ['Mercedes-Benz V-Class (7 seats)']),
    ],
  },
];

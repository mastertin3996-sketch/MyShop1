import { prisma } from "../lib/prisma";

const products = [
  { name: "Бездротові навушники", description: "Bluetooth 5.3, шумозаглушення", price: 129900, stock: 25 },
  { name: 'Смартфон 6.7"', description: "128 ГБ, AMOLED, 5000 мА·год", price: 1599900, stock: 12 },
  { name: "Механічна клавіатура", description: "Hot-swap, RGB, ПБТ-кейкепи", price: 249900, stock: 40 },
  { name: "Ігрова миша", description: "Сенсор 26K DPI, 60 г", price: 159900, stock: 33 },
  { name: 'Монітор 27" 165 Гц', description: "QHD IPS, 1 мс", price: 899900, stock: 8 },
  { name: "USB-C хаб 7-в-1", description: "HDMI 4K, PD 100 Вт, SD", price: 79900, stock: 50 },
];

async function main() {
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  for (const p of products) {
    await prisma.product.create({ data: p });
  }
  console.log(`Seeded ${products.length} products.`);
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });

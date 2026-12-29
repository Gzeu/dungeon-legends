const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");

test("package manifest defines Next.js build script", () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
  expect(pkg.name).toBe("dungeon-legends-rpg");
  expect(pkg.scripts.build).toBe("next build");
});

test("Prisma schema declares core game models", () => {
  const schema = fs.readFileSync(path.join(root, "prisma", "schema.prisma"), "utf8");
  for (const model of ["User", "Hero", "Game", "GameParticipant", "Guild", "Tournament"]) {
    expect(schema).toContain(`model ${model} {`);
  }
});

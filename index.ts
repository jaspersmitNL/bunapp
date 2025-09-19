let server = await Bun.serve({
  port: 3000,
  routes: {
    "/": () => new Response("Hello World"),
    "/json": () =>
      new Response(JSON.stringify({ message: "Hello, JSON!" }), {
        headers: { "Content-Type": "application/json" },
      }),
  },
});
console.log("Server running on http://localhost:3000");

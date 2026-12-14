
const { test } = require("node:test");
const assert = require("node:assert");
const { spawn } = require("node:child_process");

test("Cats vs Dogs application health endpoint", async () => {
    const port = 3100;

    const server = spawn(
        process.execPath,
        ["server.js"],
        {
            env: { ...process.env, PORT: String(port) },
            stdio: "ignore"
        }
    );

    try {
        let response;
        let started = false;

        for (let i = 0; i < 30; i++) {
            if (server.exitCode !== null) {
                throw new Error("Application server exited unexpectedly");
            }

            try {
                response = await fetch(`http://127.0.0.1:${port}/health`);
                started = true;
                break;
            } catch {
                await new Promise(resolve => setTimeout(resolve, 500));
            }
        }

        assert.ok(started, "Application should start successfully");
        assert.equal(response.status, 200);

        const data = await response.json();

        assert.equal(data.status, "healthy");
        assert.equal(data.application, "Cats vs Dogs");
    } finally {
        server.kill();
    }
});

const http = require("http");
const fs = require("fs");
const path = require("path");
const robloxProxy = require("./api/roblox-proxy");

const PORT = Number(process.env.PORT || 3000);
const ROOT_DIR = __dirname;

const MIME_TYPES = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".svg": "image/svg+xml",
    ".ico": "image/x-icon"
};

function readRequestBody(req) {
    return new Promise((resolve, reject) => {
        const chunks = [];
        req.on("data", (chunk) => chunks.push(chunk));
        req.on("end", () => {
            const raw = Buffer.concat(chunks).toString("utf8");
            if (!raw) {
                resolve(undefined);
                return;
            }
            try {
                resolve(JSON.parse(raw));
            } catch {
                resolve(raw);
            }
        });
        req.on("error", reject);
    });
}

function createVercelCompatRes(nodeRes) {
    return {
        setHeader(name, value) {
            nodeRes.setHeader(name, value);
        },
        status(code) {
            nodeRes.statusCode = code;
            return this;
        },
        json(payload) {
            if (!nodeRes.headersSent) {
                nodeRes.setHeader("Content-Type", "application/json; charset=utf-8");
            }
            nodeRes.end(JSON.stringify(payload));
            return this;
        },
        end(body) {
            nodeRes.end(body);
            return this;
        }
    };
}

const server = http.createServer(async (req, res) => {
    const parsedUrl = new URL(req.url, `http://localhost:${PORT}`);

    if (parsedUrl.pathname === "/api/roblox-proxy") {
        const query = Object.fromEntries(parsedUrl.searchParams.entries());
        const body = req.method === "POST" ? await readRequestBody(req) : undefined;
        await robloxProxy({ method: req.method, query, body }, createVercelCompatRes(res));
        return;
    }

    let safePath = decodeURIComponent(parsedUrl.pathname);
    if (safePath === "/") {
        safePath = "/index.html";
    }

    const filePath = path.resolve(ROOT_DIR, `.${safePath}`);
    if (!filePath.startsWith(ROOT_DIR)) {
        res.writeHead(403, { "Content-Type": "text/plain" });
        res.end("Forbidden");
        return;
    }

    fs.readFile(filePath, (err, content) => {
        if (err) {
            res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
            res.end("Not Found");
            return;
        }

        const ext = path.extname(filePath).toLowerCase();
        res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
        res.end(content);
    });
});

server.listen(PORT, "127.0.0.1", () => {
    console.log(`RYUKO STORE local server running at http://127.0.0.1:${PORT}`);
});

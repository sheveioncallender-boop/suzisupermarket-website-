/** @odoo-module **/
import { registry } from "@web/core/registry";
import { rpc } from "@web/core/network/rpc";

function configureSigning(qz) {
    const config_id = Number(window.odoo.pos_config_id);
    const pending = new Map();
    qz.security.setCertificatePromise(async () => rpc("/suzi-qz/certificate", { config_id }),
        { rejectOnFailure: true });
    qz.security.setSignatureAlgorithm("SHA512");
    // QZ gives the signature callback only a digest. Retain the exact request
    // long enough for the server to reconstruct and authorize the operation.
    qz.api.setSha256Type(async (message) => {
        const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(message));
        const digest = Array.from(new Uint8Array(bytes), n => n.toString(16).padStart(2, "0")).join("");
        pending.set(digest, message);
        return digest;
    });
    qz.security.setSignaturePromise(async (digest) => {
        const message = pending.get(digest);
        pending.delete(digest);
        if (!message) throw new Error("Missing QZ drawer request.");
        return rpc("/suzi-qz/sign", { config_id, message });
    });
}

registry.category("suzi_drawer").add("configureSigning", configureSigning);

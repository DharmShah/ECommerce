import { getToken } from "next-auth/jwt";

const auth = async (req, res, next) => {
    const token = await getToken({
        req,
        secret: process.env.JWT_SECRET || process.env.NEXTAUTH_SECRET || "glassshield-dev-secret-key",
        secureCookie: process.env.NODE_ENV === "production" && !!process.env.NEXTAUTH_URL?.startsWith("https"),
    });

    if(token) {
        // sing in
        req.user = token.sub;
        next();
    } else {
        res.status(401).json({ message: "Not signed in: "});
    }
    // res.end();
};

export default auth;

// Simulación de base de datos en memoria
let users = [];

/**
 * Controlador para registrar un nuevo usuario
 */
exports.register = (req, res) => {
    const { username, password } = req.body;

    const existingUser = users.find(user => user.username === username);
    if (existingUser) {
        return res.status(400).json({ message: 'El usuario ya existe.' });
    }

    users.push({ username, password });
    return res.status(201).json({ message: 'Usuario registrado correctamente.' });
};

/**
 * Controlador para autenticar usuario
 */
exports.login = (req, res) => {
    const { username, password } = req.body;

    const user = users.find(user => user.username === username && user.password === password);

    if (user) {
        return res.status(200).json({ message: 'Autenticación satisfactoria.' });
    } else {
        return res.status(401).json({ message: 'Error en la autenticación.' });
    }
};
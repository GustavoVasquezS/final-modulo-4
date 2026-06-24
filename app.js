// Clase principal que administra los usuarios obtenidos del web service
class GestorUsuarios {

	// Al crear el objeto, inicio el array vacío y lanzo la petición de datos
	constructor() {
		this.usuarios = [];
		this.listo = this._cargarDatos();
	}

	// Pido los datos al endpoint con XMLHttpRequest y los guardo en this.usuarios
	_cargarDatos() {
		return new Promise((resolve, reject) => {
			const xhr = new XMLHttpRequest();
			xhr.open('GET', 'https://jsonplaceholder.typicode.com/users');

			xhr.onload = () => {
				if (xhr.status === 200) {
					this.usuarios = JSON.parse(xhr.responseText);
					resolve();
				} else {
					reject(new Error(`Error HTTP ${xhr.status}`));
				}
			};

			xhr.onerror = () => reject(new Error('Error de red'));
			xhr.send();
		});
	}

	// Extraigo solo el nombre de cada usuario y los retorno como array
	async listarNombres() {
		await this.listo;
		const nombres = this.usuarios.map(u => u.name);
		console.log('Nombres:', nombres);
		return nombres;
	}

	// Busco un usuario por nombre y muestro su username y email
	async infoBasica() {
		await this.listo;
		let nombre = prompt('Ingresa el nombre del usuario:');
		if (!nombre) return null;
		nombre = nombre.trim(); // elimino espacios accidentales al inicio y al final
		const usuario = this.usuarios.find(u => u.name.toLowerCase() === nombre.toLowerCase());
		if (!usuario) {
			console.log('Usuario no encontrado');
			return null;
		}
		const { username, email } = usuario;
		console.log(`Username: ${username} | Email: ${email}`);
		return { username, email };
	}

	// Busco un usuario por nombre y muestro todos los campos de su dirección
	async infoDireccion() {
		await this.listo;
		let nombre = prompt('Ingresa el nombre del usuario:');
		if (!nombre) return null;
		nombre = nombre.trim();
		const usuario = this.usuarios.find(u => u.name.toLowerCase() === nombre.toLowerCase());
		if (!usuario) {
			console.log('Usuario no encontrado');
			return null;
		}
		const { address } = usuario;
		console.log('Dirección:', address);
		return address;
	}

	// Busco un usuario por nombre y muestro su teléfono, sitio web y compañía completa
	async infoAvanzada() {
		await this.listo;
		let nombre = prompt('Ingresa el nombre del usuario:');
		if (!nombre) return null;
		nombre = nombre.trim();
		const usuario = this.usuarios.find(u => u.name.toLowerCase() === nombre.toLowerCase());
		if (!usuario) {
			console.log('Usuario no encontrado');
			return null;
		}
		const { phone, website, company } = usuario;
		console.log(`Teléfono: ${phone} | Sitio web: ${website}`);
		console.log('Compañía:', company);
		return { phone, website, company };
	}

	// Recorro todos los usuarios y retorno el nombre y catchphrase de cada compañía
	async listarCompanias() {
		await this.listo;
		const companias = this.usuarios.map(u => ({
			empresa: u.company.name,
			catchphrase: u.company.catchPhrase
		}));
		console.log('Compañías:', companias);
		return companias;
	}

	// Extraigo los nombres y los ordeno alfabéticamente con sort()
	async nombresAlfabeticamente() {
		await this.listo;
		const nombres = this.usuarios.map(u => u.name).sort();
		console.log('Nombres ordenados:', nombres);
		return nombres;
	}
}

// Función que escribe el resultado de cada método en el div de la página
const mostrar = (html) => {
	document.getElementById('resultado').innerHTML = html;
};

// Creo la instancia, esto activa el constructor y lanza la petición automáticamente
const gestor = new GestorUsuarios();

// Cada botón escucha el evento clic y llama al método correspondiente
document.getElementById('btn-nombres').addEventListener('click', async () => {
	const nombres = await gestor.listarNombres();
	mostrar(nombres.map((n, i) => `${i + 1}. ${n}`).join('<br>'));
});

document.getElementById('btn-info-basica').addEventListener('click', async () => {
	const info = await gestor.infoBasica();
	if (info) {
		mostrar(`<strong>Username:</strong> ${info.username}<br><strong>Email:</strong> ${info.email}`);
	} else {
		mostrar('Usuario no encontrado.');
	}
});

document.getElementById('btn-direccion').addEventListener('click', async () => {
	const dir = await gestor.infoDireccion();
	if (dir) {
		const { street, suite, city, zipcode, geo } = dir;
		mostrar(
			`<strong>Calle:</strong> ${street}<br>` +
			`<strong>Suite:</strong> ${suite}<br>` +
			`<strong>Ciudad:</strong> ${city}<br>` +
			`<strong>ZIP:</strong> ${zipcode}<br>` +
			`<strong>Lat:</strong> ${geo.lat} | <strong>Lng:</strong> ${geo.lng}`
		);
	} else {
		mostrar('Usuario no encontrado.');
	}
});

document.getElementById('btn-info-avanzada').addEventListener('click', async () => {
	const info = await gestor.infoAvanzada();
	if (info) {
		const { phone, website, company } = info;
		mostrar(
			`<strong>Teléfono:</strong> ${phone}<br>` +
			`<strong>Sitio web:</strong> ${website}<br><br>` +
			`<strong>Empresa:</strong> ${company.name}<br>` +
			`<strong>Catchphrase:</strong> "${company.catchPhrase}"<br>` +
			`<strong>BS:</strong> ${company.bs}`
		);
	} else {
		mostrar('Usuario no encontrado.');
	}
});

document.getElementById('btn-companias').addEventListener('click', async () => {
	const companias = await gestor.listarCompanias();
	mostrar(companias.map(c =>
		`<strong>${c.empresa}</strong>: "${c.catchphrase}"`
	).join('<br><br>'));
});

document.getElementById('btn-alfabetico').addEventListener('click', async () => {
	const nombres = await gestor.nombresAlfabeticamente();
	mostrar(nombres.map((n, i) => `${i + 1}. ${n}`).join('<br>'));
});

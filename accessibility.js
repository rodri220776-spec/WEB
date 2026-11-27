(() => {
	const translations = {
		es: {
			shared: { language: 'Idioma', readOn: 'Activar lectura en voz alta', readOff: 'Desactivar lectura en voz alta', unavailable: 'La lectura en voz alta no está disponible en este navegador.' },
			app: {
				title: 'CorreoSeguro | Página principal', workspace: 'Espacio de trabajo', nav: 'Navegación principal', home: 'Inicio', inbox: 'Bandeja de entrada', sent: 'Enviados', archived: 'Archivados', flowchart: 'Flujograma', unlock: 'Activa CorreoSeguro Plus para desbloquear',
				account: 'Tu cuenta', activeSession: 'Sesión activa', logout: 'Cerrar sesión', breadcrumb: 'Panel principal / Hoy', morning: 'Buenos días', notifications: 'Ver notificaciones', newMessage: 'Nuevo mensaje',
				activity: 'Resumen de actividad', received: 'Mensajes recibidos', week: '↑ 12% esta semana', unread: 'Sin leer', attention: 'Requieren tu atención', protection: 'Protección', verified: 'Cuenta verificada',
				plus: 'Más espacio para tus conversaciones', plusDescription: 'Activa tu plan y disfruta de 50 GB, filtros avanzados y soporte prioritario.', month: '/ mes', activate: 'Activar plan', unlockMail: 'Activa el plan para desbloquear las opciones de correo.',
				lastMessages: 'Últimos mensajes', emptyInbox: 'Los mensajes enviados por otras cuentas de CorreoSeguro aparecerán aquí.', accountStatus: 'Estado de cuenta', allGood: 'Todo está en orden', secureStatus: 'Tu cuenta y tus sesiones están protegidas. No detectamos actividad inusual.',
				emailVerified: 'Correo verificado', active: 'ACTIVO', lastAccess: 'Último acceso', now: 'Ahora', openSessions: 'Sesiones abiertas', device: '1 DISPOSITIVO', mail: 'Correo', noMessages: 'No hay mensajes en esta carpeta.',
				backList: '← Volver a la lista', archive: 'Archivar', restore: 'Restaurar', flowTitle: 'Flujograma del sistema', openSeparately: 'Abrir aparte ↗', flowFrame: 'Flujograma del control de acceso',
				checkout: 'Checkout protegido', activatePlus: 'Activa CorreoSeguro Plus', paymentSubtitle: '50 GB de almacenamiento y herramientas avanzadas por 4,99 € al mes.', chooseSimulation: 'Elige una simulación', noRequest: 'No se enviará ninguna solicitud real',
				noPaypal: 'No se abrirá ni contactará con PayPal', bizumPhone: 'Teléfono de Bizum', paypalEmail: 'Correo de PayPal', payBizum: 'Pagar con Bizum', payPaypal: 'Pagar con PayPal', simulateBizum: 'Simular pago con Bizum', simulatePaypal: 'Simular pago con PayPal',
				demoPayment: 'Modo demostración: no se realiza ningún cargo. El plan de prueba dura 30 días y puede cancelarse.', closePayment: 'Cerrar pago', closeCompose: 'Cerrar redacción', newMessageTitle: 'Nuevo mensaje',
				demoRecipients: 'En la demo, solo puedes escribir a cuentas registradas y verificadas.', to: 'Para', subject: 'Asunto', message: 'Mensaje', subjectPlaceholder: 'Asunto del mensaje', messagePlaceholder: 'Escribe tu mensaje',
				sendMessage: 'Enviar mensaje', internalMessage: 'Este mensaje se guarda dentro de CorreoSeguro; no se envía a direcciones externas.',
				noPremium: 'Necesitas un plan Plus activo para consultar el correo.', noCompose: 'Necesitas un plan Plus activo para escribir mensajes.', loading: 'Cargando mensajes…', messageCountOne: ' mensaje', messageCountMany: ' mensajes',
				toPrefix: 'Para: ', fromPrefix: 'De: ', completeMessage: 'Completa destinatario, asunto y mensaje.', savedMessage: 'Mensaje guardado en Enviados y entregado en la cuenta destinataria.',
				noNotifications: 'No tienes notificaciones nuevas.', cancelConfirm: '¿Cancelar el plan Plus de prueba? Las opciones premium se bloquearán inmediatamente.', cancelled: 'Plan cancelado.',
				cancelledPremium: 'Plan cancelado. Las opciones premium están bloqueadas.', activateToUnlock: 'Activa el plan para desbloquear las opciones de correo.', trialEnded: 'El periodo de prueba ha terminado.',
				bizumInvalid: 'Escribe un teléfono de Bizum válido.', paypalInvalid: 'Escribe un correo de PayPal válido.', 				cancelPlan: 'Cancelar plan', verifiedUntil: 'Plan de prueba activo hasta ', planActiveUntil: 'Plan de prueba activo hasta ',
				paySuccess: 'Plan de prueba activado hasta ', dayFormatLocale: 'es-ES'
			},
			database: {
				title: 'CorreoSeguro | Base de datos', eyebrow: 'Zona privada · Administrador', heading: 'Administración', intro: 'Gestiona los usuarios, pagos y sesiones de CorreoSeguro.',
				home: 'Volver al inicio', refresh: 'Actualizar', logout: 'Cerrar sesión', gateTitle: 'Acceso exclusivo', gateIntro: 'Inicia sesión con las credenciales de administración para consultar la base de datos.',
				adminEmail: 'Correo de administrador', password: 'Contraseña', login: 'Entrar al panel', summary: 'Resumen de la base de datos', users: 'Usuarios', payments: 'Pagos', sessions: 'Sesiones activas', verifications: 'Verificaciones pendientes',
				columnsUsers: ['ID', 'Nombre', 'Correo', 'Rol', 'Verificado', 'Creado', 'Acción'], columnsPayments: ['ID', 'Usuario', 'Importe', 'Método', 'Estado', 'Referencia', 'Fecha', 'Acción'],
				columnsSessions: ['Usuario', 'Correo', 'Expira', 'Acción'], columnsVerifications: ['Correo', 'Expira'], records: ' registros', record: ' registro', empty: 'No hay datos en esta tabla.',
				action: 'Acción', yes: 'Sí', no: 'No', adminRole: 'Administrador', userRole: 'Usuario', approved: 'Aprobado', protected: 'Protegida', delete: 'Borrar', closeSession: 'Cerrar sesión', previous: 'Anterior', errorLoad: 'No se pudo cargar la base de datos.',
				deleteUserConfirm: '¿Borrar este usuario y todos sus pagos, verificaciones y sesiones?', closeSessionConfirm: '¿Cerrar esta sesión activa?', deletePaymentConfirm: '¿Eliminar este pago? Esta acción no se puede deshacer.',
				sessionCheckError: 'No se pudo comprobar la sesión. Recarga la página.', loginError: 'No se pudo iniciar sesión.', logoutError: 'No se pudo cerrar la sesión.', dateLocale: 'es-ES'
			},
			flow: {
				title: 'CorreoSeguro | Flujograma', back: '← Volver al acceso', eyebrow: 'Documentación del sistema', heading: 'Flujo de control de acceso',
				intro: 'Recorrido que sigue una persona desde que entra al sistema hasta que accede a su página principal.', aria: 'Flujograma del control de acceso',
				start: 'Inicio', openLogin: 'La persona abre', continue: 'continuar', ifCreatesAccount: 'si crea una cuenta', choose: 'Elegir una opción', login: 'Iniciar sesión', create: 'Crear cuenta', register: 'Completar registro',
				registerFields: 'Nombre, correo electrónico y contraseña de mínimo 8 caracteres.', correct: 'datos correctos', valid: '¿Datos válidos?', showError: 'No: mostrar error', saveAccount: 'Sí: guardar cuenta',
				yes: 'sí', confirm: 'Confirmar correo', codeDescription: 'Se genera un código de 6 dígitos para verificar la dirección.', codeSent: 'código enviado', codeValid: '¿Código correcto?', resend: 'No: reenviar código',
				activateAccount: 'Sí: activar cuenta', accountActive: 'cuenta activa', signIn: 'Iniciar sesión', checkCredentials: 'Se comprueban el correo y la contraseña guardados localmente.',
				credentialsCorrect: 'credenciales correctas', granted: 'Acceso concedido', createSession: 'Se crea la sesión y se abre', homePage: 'la página principal.', viewHome: 'Ver página principal →',
				legendAction: 'Acción', decision: 'Decisión', startEnd: 'Inicio / final'
			}
		},
		'en': {
			shared: { language: 'Language', readOn: 'Turn on read aloud', readOff: 'Turn off read aloud', unavailable: 'Read aloud is not available in this browser.' },
			app: {
				title: 'CorreoSeguro | Home', workspace: 'Workspace', nav: 'Main navigation', home: 'Home', inbox: 'Inbox', sent: 'Sent', archived: 'Archived', flowchart: 'Flowchart', unlock: 'Activate CorreoSeguro Plus to unlock',
				account: 'Your account', activeSession: 'Active session', logout: 'Log out', breadcrumb: 'Main panel / Today', morning: 'Good morning', notifications: 'View notifications', newMessage: 'New message',
				activity: 'Activity summary', received: 'Messages received', week: '↑ 12% this week', unread: 'Unread', attention: 'Need your attention', protection: 'Protection', verified: 'Verified account',
				plus: 'More room for your conversations', plusDescription: 'Activate your plan and enjoy 50 GB, advanced filters, and priority support.', month: '/ month', activate: 'Activate plan', unlockMail: 'Activate the plan to unlock email features.',
				lastMessages: 'Recent messages', emptyInbox: 'Messages sent by other CorreoSeguro accounts will appear here.', accountStatus: 'Account status', allGood: 'Everything is in order', secureStatus: 'Your account and sessions are protected. No unusual activity detected.',
				emailVerified: 'Email verified', active: 'ACTIVE', lastAccess: 'Last access', now: 'Now', openSessions: 'Open sessions', device: '1 DEVICE', mail: 'Email', noMessages: 'No messages in this folder.',
				backList: '← Back to list', archive: 'Archive', restore: 'Restore', flowTitle: 'System flowchart', openSeparately: 'Open separately ↗', flowFrame: 'Access control flowchart',
				checkout: 'Secure checkout', activatePlus: 'Activate CorreoSeguro Plus', paymentSubtitle: '50 GB of storage and advanced tools for €4.99 per month.', chooseSimulation: 'Choose a simulation', noRequest: 'No real request will be sent',
				noPaypal: 'PayPal will not be opened or contacted', bizumPhone: 'Bizum phone number', paypalEmail: 'PayPal email', payBizum: 'Pay with Bizum', payPaypal: 'Pay with PayPal', simulateBizum: 'Simulate Bizum payment', simulatePaypal: 'Simulate PayPal payment',
				demoPayment: 'Demo mode: no charge will be made. The trial lasts 30 days and can be cancelled.', closePayment: 'Close payment', closeCompose: 'Close composer', newMessageTitle: 'New message',
				demoRecipients: 'In this demo, you can only write to registered and verified accounts.', to: 'To', subject: 'Subject', message: 'Message', subjectPlaceholder: 'Message subject', messagePlaceholder: 'Write your message',
				sendMessage: 'Send message', internalMessage: 'This message is saved in CorreoSeguro; it is not sent to external addresses.',
				noPremium: 'You need an active Plus plan to check your email.', noCompose: 'You need an active Plus plan to write messages.', loading: 'Loading messages…', messageCountOne: ' message', messageCountMany: ' messages',
				toPrefix: 'To: ', fromPrefix: 'From: ', completeMessage: 'Enter a recipient, subject, and message.', savedMessage: 'Message saved in Sent and delivered to the recipient account.',
				noNotifications: 'You have no new notifications.', cancelConfirm: 'Cancel the Plus trial plan? Premium features will be locked immediately.', cancelled: 'Plan cancelled.',
				cancelledPremium: 'Plan cancelled. Premium features are locked.', activateToUnlock: 'Activate the plan to unlock email features.', trialEnded: 'The trial period has ended.',
				bizumInvalid: 'Enter a valid Bizum phone number.', paypalInvalid: 'Enter a valid PayPal email address.', 				cancelPlan: 'Cancel plan', verifiedUntil: 'Trial plan active until ', planActiveUntil: 'Trial plan active until ',
				paySuccess: 'Trial plan activated until ', dayFormatLocale: 'en-US'
			},
			database: {
				title: 'CorreoSeguro | Database', eyebrow: 'Private area · Administrator', heading: 'Administration', intro: 'Manage CorreoSeguro users, payments, and sessions.',
				home: 'Back to home', refresh: 'Refresh', logout: 'Log out', gateTitle: 'Restricted access', gateIntro: 'Sign in with administrator credentials to view the database.',
				adminEmail: 'Administrator email', password: 'Password', login: 'Open admin panel', summary: 'Database summary', users: 'Users', payments: 'Payments', sessions: 'Active sessions', verifications: 'Pending verifications',
				columnsUsers: ['ID', 'Name', 'Email', 'Role', 'Verified', 'Created', 'Action'], columnsPayments: ['ID', 'User', 'Amount', 'Method', 'Status', 'Reference', 'Date', 'Action'],
				columnsSessions: ['User', 'Email', 'Expires', 'Action'], columnsVerifications: ['Email', 'Expires'], records: ' records', record: ' record', empty: 'No data in this table.',
				action: 'Action', yes: 'Yes', no: 'No', adminRole: 'Administrator', userRole: 'User', approved: 'Approved', protected: 'Protected', delete: 'Delete', closeSession: 'Close session', previous: 'Legacy', errorLoad: 'Could not load the database.',
				deleteUserConfirm: 'Delete this user and all their payments, verifications, and sessions?', closeSessionConfirm: 'Close this active session?', deletePaymentConfirm: 'Delete this payment? This cannot be undone.',
				sessionCheckError: 'Could not verify the session. Refresh the page.', loginError: 'Could not sign in.', logoutError: 'Could not log out.', dateLocale: 'en-US'
			},
			flow: {
				title: 'CorreoSeguro | Flowchart', back: '← Back to sign in', eyebrow: 'System documentation', heading: 'Access control flow',
				intro: 'The path a person follows from entering the system to reaching the home page.', aria: 'Access control flowchart',
				start: 'Start', openLogin: 'The user opens', continue: 'continue', ifCreatesAccount: 'if creating an account', choose: 'Choose an option', login: 'Sign in', create: 'Create account', register: 'Complete registration',
				registerFields: 'Name, email address, and a password of at least 8 characters.', correct: 'valid details', valid: 'Valid details?', showError: 'No: show error', saveAccount: 'Yes: save account',
				yes: 'yes', confirm: 'Confirm email', codeDescription: 'A 6-digit code is generated to verify the address.', codeSent: 'code sent', codeValid: 'Correct code?', resend: 'No: resend code',
				activateAccount: 'Yes: activate account', accountActive: 'account active', signIn: 'Sign in', checkCredentials: 'The saved email and password are checked locally.',
				credentialsCorrect: 'valid credentials', granted: 'Access granted', createSession: 'A session is created and', homePage: 'the home page opens.', viewHome: 'View home page →',
				legendAction: 'Action', decision: 'Decision', startEnd: 'Start / end'
			}
		},
		'zh': {
			shared: { language: '语言', readOn: '开启朗读', readOff: '关闭朗读', unavailable: '此浏览器不支持朗读功能。' },
			app: {
				title: 'CorreoSeguro | 主页', workspace: '工作区', nav: '主导航', home: '首页', inbox: '收件箱', sent: '已发送', archived: '已归档', flowchart: '流程图', unlock: '启用 CorreoSeguro Plus 以解锁',
				account: '您的账户', activeSession: '会话已激活', logout: '退出登录', breadcrumb: '主面板 / 今天', morning: '早上好', notifications: '查看通知', newMessage: '新邮件',
				activity: '活动摘要', received: '收到的邮件', week: '↑ 本周 12%', unread: '未读', attention: '需要您处理', protection: '保护状态', verified: '账户已验证',
				plus: '为您的交流提供更多空间', plusDescription: '启用套餐即可享受 50 GB 空间、高级筛选和优先支持。', month: '/ 月', activate: '启用套餐', unlockMail: '启用套餐以解锁邮件功能。',
				lastMessages: '最近邮件', emptyInbox: '其他 CorreoSeguro 账户发送的邮件会显示在这里。', accountStatus: '账户状态', allGood: '一切正常', secureStatus: '您的账户和会话均受保护，未发现异常活动。',
				emailVerified: '邮箱已验证', active: '已启用', lastAccess: '上次登录', now: '现在', openSessions: '已打开的会话', device: '1 台设备', mail: '邮件', noMessages: '此文件夹中没有邮件。',
				backList: '← 返回列表', archive: '归档', restore: '恢复', flowTitle: '系统流程图', openSeparately: '单独打开 ↗', flowFrame: '访问控制流程图',
				checkout: '安全结账', activatePlus: '启用 CorreoSeguro Plus', paymentSubtitle: '每月 4.99 欧元，享受 50 GB 存储空间和高级工具。', chooseSimulation: '选择模拟方式', noRequest: '不会发送真实请求',
				noPaypal: '不会打开或联系 PayPal', bizumPhone: 'Bizum 电话号码', paypalEmail: 'PayPal 邮箱', payBizum: '使用 Bizum 付款', payPaypal: '使用 PayPal 付款', simulateBizum: '模拟 Bizum 付款', simulatePaypal: '模拟 PayPal 付款',
				demoPayment: '演示模式：不会扣款。试用期为 30 天，可随时取消。', closePayment: '关闭付款窗口', closeCompose: '关闭邮件编辑器', newMessageTitle: '新邮件',
				demoRecipients: '演示中只能向已注册并验证的账户发送邮件。', to: '收件人', subject: '主题', message: '邮件内容', subjectPlaceholder: '邮件主题', messagePlaceholder: '请输入邮件内容',
				sendMessage: '发送邮件', internalMessage: '邮件保存在 CorreoSeguro 中，不会发送到外部地址。',
				noPremium: '需要启用 Plus 套餐才能查看邮件。', noCompose: '需要启用 Plus 套餐才能撰写邮件。', loading: '正在加载邮件…', messageCountOne: ' 封邮件', messageCountMany: ' 封邮件',
				toPrefix: '收件人：', fromPrefix: '发件人：', completeMessage: '请填写收件人、主题和邮件内容。', savedMessage: '邮件已保存到已发送，并送达收件人账户。',
				noNotifications: '没有新通知。', cancelConfirm: '确定取消 Plus 试用套餐吗？高级功能将立即锁定。', cancelled: '套餐已取消。',
				cancelledPremium: '套餐已取消，高级功能已锁定。', activateToUnlock: '启用套餐以解锁邮件功能。', trialEnded: '试用期已结束。',
				bizumInvalid: '请输入有效的 Bizum 电话号码。', paypalInvalid: '请输入有效的 PayPal 邮箱。', 				cancelPlan: '取消套餐', verifiedUntil: '试用套餐有效期至 ', planActiveUntil: '试用套餐有效期至 ',
				paySuccess: '试用套餐已启用，有效期至 ', dayFormatLocale: 'zh-CN'
			},
			database: {
				title: 'CorreoSeguro | 数据库', eyebrow: '私人区域 · 管理员', heading: '管理', intro: '管理 CorreoSeguro 用户、付款和会话。',
				home: '返回首页', refresh: '刷新', logout: '退出登录', gateTitle: '专属访问', gateIntro: '使用管理员凭据登录以查看数据库。',
				adminEmail: '管理员邮箱', password: '密码', login: '进入管理面板', summary: '数据库摘要', users: '用户', payments: '付款', sessions: '活动会话', verifications: '待验证',
				columnsUsers: ['编号', '姓名', '邮箱', '角色', '已验证', '创建时间', '操作'], columnsPayments: ['编号', '用户', '金额', '方式', '状态', '参考号', '日期', '操作'],
				columnsSessions: ['用户', '邮箱', '到期时间', '操作'], columnsVerifications: ['邮箱', '到期时间'], records: ' 条记录', record: ' 条记录', empty: '此表中没有数据。',
				action: '操作', yes: '是', no: '否', adminRole: '管理员', userRole: '用户', approved: '已批准', protected: '受保护', delete: '删除', closeSession: '关闭会话', previous: '旧记录', errorLoad: '无法加载数据库。',
				deleteUserConfirm: '删除此用户及其所有付款、验证和会话？', closeSessionConfirm: '关闭此活动会话？', deletePaymentConfirm: '删除此付款？此操作无法撤销。',
				sessionCheckError: '无法验证会话。请刷新页面。', loginError: '无法登录。', logoutError: '无法退出登录。', dateLocale: 'zh-CN'
			},
			flow: {
				title: 'CorreoSeguro | 流程图', back: '← 返回登录', eyebrow: '系统文档', heading: '访问控制流程',
				intro: '用户从进入系统到访问主页所经历的流程。', aria: '访问控制流程图',
				start: '开始', openLogin: '用户打开', continue: '继续', ifCreatesAccount: '如果要创建账户', choose: '选择操作', login: '登录', create: '创建账户', register: '完成注册',
				registerFields: '姓名、邮箱地址和至少 8 个字符的密码。', correct: '信息正确', valid: '信息有效吗？', showError: '否：显示错误', saveAccount: '是：保存账户',
				yes: '是', confirm: '确认邮箱', codeDescription: '系统会生成 6 位确认码以验证邮箱地址。', codeSent: '已发送确认码', codeValid: '确认码正确吗？', resend: '否：重新发送确认码',
				activateAccount: '是：激活账户', accountActive: '账户已激活', signIn: '登录', checkCredentials: '系统会检查已保存的邮箱和密码。',
				credentialsCorrect: '凭据正确', granted: '已允许访问', createSession: '系统会创建会话并打开', homePage: '主页。', viewHome: '查看主页 →',
				legendAction: '操作', decision: '判断', startEnd: '开始 / 结束'
			}
		}
	};

	const page = document.body.dataset.translationPage;
	const languageNames = { es: 'es-ES', en: 'en-US', zh: 'zh-CN' };
	const savedLanguage = localStorage.getItem('correoseguro-language');
	let language = savedLanguage === 'en' || savedLanguage === 'zh' ? savedLanguage : 'es';
	let speechEnabled = false;
	let speechTimer;

	function translate(key) {
		return translations[language]?.[page]?.[key] || key;
	}

	function applyLanguage(nextLanguage) {
		language = nextLanguage === 'en' || nextLanguage === 'zh' ? nextLanguage : 'es';
		localStorage.setItem('correoseguro-language', language);
		document.documentElement.lang = languageNames[language];
		document.querySelectorAll('[data-i18n]').forEach((element) => {
			const key = element.dataset.i18n;
			const translated = translations[language]?.[page]?.[key];
			if (translated && !Array.isArray(translated)) element.textContent = translated;
		});
		document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
			const key = element.dataset.i18nPlaceholder;
			const translated = translations[language]?.[page]?.[key];
			if (translated) element.placeholder = translated;
		});
		document.querySelectorAll('[data-i18n-title]').forEach((element) => {
			const key = element.dataset.i18nTitle;
			const translated = translations[language]?.[page]?.[key];
			if (translated) element.title = translated;
		});
		document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
			const key = element.dataset.i18nAriaLabel;
			const translated = translations[language]?.[page]?.[key];
			if (translated) element.setAttribute('aria-label', translated);
		});
		document.title = translate('title');
		const selector = document.getElementById('language-select');
		selector.value = language;
		selector.setAttribute('aria-label', translations[language].shared.language);
		document.querySelector('.language-picker').textContent = translations[language].shared.language;
		const toggle = document.getElementById('speech-toggle');
		toggle.textContent = translations[language].shared[speechEnabled ? 'readOff' : 'readOn'];
		toggle.setAttribute('aria-pressed', String(speechEnabled));
	}

	function speakElement(element) {
		if (!speechEnabled || !('speechSynthesis' in window)) return;
		const label = element.labels && element.labels.length ? element.labels[0].textContent : '';
		const text = element.getAttribute('aria-label') || label || element.innerText || element.textContent;
		if (!text || !text.trim()) return;
		window.clearTimeout(speechTimer);
		speechTimer = window.setTimeout(() => {
			window.speechSynthesis.cancel();
			const utterance = new SpeechSynthesisUtterance(text.trim());
			utterance.lang = languageNames[language];
			window.speechSynthesis.speak(utterance);
		}, 250);
	}

	document.getElementById('language-select').addEventListener('change', (event) => applyLanguage(event.target.value));
	document.getElementById('speech-toggle').addEventListener('click', () => {
		if (!('speechSynthesis' in window)) {
			const messages = { es: 'La lectura en voz alta no está disponible en este navegador.', en: translations.en.shared.unavailable, zh: translations.zh.shared.unavailable };
			window.alert(messages[language]);
			return;
		}
		speechEnabled = !speechEnabled;
		document.getElementById('speech-toggle').textContent = translations[language].shared[speechEnabled ? 'readOff' : 'readOn'];
		document.getElementById('speech-toggle').setAttribute('aria-pressed', String(speechEnabled));
		if (speechEnabled) speakElement(document.getElementById('speech-toggle'));
		else window.speechSynthesis.cancel();
	});
	document.addEventListener('pointerover', (event) => {
		const target = event.target.closest('button, a, input, select, textarea, label, h1, h2, h3, p, li, th, td, .metric, .stat, .flow-node, .connector, .legend');
		if (target && !target.contains(event.relatedTarget)) speakElement(target);
	});
	document.addEventListener('focusin', (event) => speakElement(event.target));
	window.translateApp = translate;
	applyLanguage(language);
	document.getElementById('language-select').addEventListener('change', () => {
		window.dispatchEvent(new CustomEvent('correoseguro-language-change', { detail: { language } }));
	});
})();

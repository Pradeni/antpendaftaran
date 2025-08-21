function show_alert(title, content, icon, timer) {
	
	let message = content;
	if (typeof (content) == 'object') 
	{
		message = '<ul>';
		for (k in content) {
			message += '<li>' + content[k] + '</li>';
		}
		message += '</ul>';
	}
	
	const setting = { 
		title: title,
		html: message,
		icon: icon,
		showConfirmButton : true
	}
	
	if (timer) {
		setting.timer = timer
		setting.showConfirmButton = false
	}
	
	Swal.fire( setting )
}

function generate_alert(type, message) {
	return '<div class="alert alert-dismissible alert-'+type+'" role="alert">' + message + '<button type="button" class="close" data-dismiss="alert" aria-label="Close"><span aria-hidden="true">&times;</span></button></div>';
	
}

function format_ribuan(bilangan) 
{
	bilangan = parseFloat( bilangan.toString().replace(/\D/g, '') );
	
	if (bilangan == 0 || bilangan == '') {
		return 0;
	}
	
	if (!bilangan)
		return 0;
	
	let minus = bilangan.toString().substr(0,1) == '-' ? '-' : '';
	
	
	var	reverse = bilangan.toString().split('').reverse().join(''),
		ribuan 	= reverse.match(/\d{1,3}/g);
		ribuan	= ribuan.join('.').split('').reverse().join('');
	
	return minus + ribuan;
}

function setInt (number) {
	number = parseFloat( number.replace(/\D/g, '') );
	if (!number)
		return 0;
	return number;
}

function parse_message(content) {

	let message = content;
	if (typeof (content) == 'object') 
	{
		keys = Object.keys(content);
		
		if (keys.length == 1) {
			for (k in content) {
				message = content[k];
			}
		} else {
			message = '<ul class="list-circle">';
			for (k in content) {
				message += '<li>' + content[k] + '</li>';
			}
			message += '</ul>';
		}
	}
	
	return message;
}

function alert_icon(message, type = '') {
	
	if (!type) {
		type = 'danger';
	}
	
	switch(type) {
		case 'danger':
			icon = 'times-circle';
			text_class = 'text-danger';
			break;
		case 'success':
			icon = 'circle-check';
			text_class = 'text-success';
			break;
		
	}
	
	messageTitle = '';
	btnSuccessLabel = 'OK';
	closeButton = true;
	callback = function(){};
	
	if (!icon) {
		icon = 'times-circle';
	}
	
	if (typeof message == 'object') 
	{
		if ('callback' in message) {
			callback = message.callback;
		}
		
		if ('btnSuccessLabel' in message) {
			btnSuccessLabel = message.btnSuccessLabel;
		}
		
		if ('closeButton' in message) {
			closeButton = message.closeButton;
		}
		
		if ('title' in message) {
			messageTitle = message.title;
		}
		
		if ('responseJSON' in message) {
			if ('message' in message.responseJSON) {
				message = message.responseJSON.message + ': <ul class="list-circle"><li>file: ' + message.responseJSON.file + '</li><li>line: ' + message.responseJSON.line + '</li></ul>';
			}
		} else if ('message' in message) {
			message = message.message;
			if (typeof message == 'object') {
				if ('file' in message) {
					message += '<br/>' + 'File: ' + message.file;
				}
			}
		} else {
			message = parse_message(message);
		}
	}
	
	$bootbox_alert = bootbox.dialog({
		title: messageTitle,
		closeButton : closeButton,
		message: '<div class="d-flex"><i class="fas fa-' + icon + ' me-3 fs-3 ' + text_class + '"></i><span>' + message + '</span></div>',
		buttons: {
			/* cancel: {
				label: '';
			}, */
			success: {
				label : btnSuccessLabel,
				callback: callback
			}
		}
	})
	return $bootbox_alert;
	
	// bootbox.alert('<div class="d-flex"><i class="fas fa-' + icon + ' me-3 fs-3 ' + text_class + '"></i><span>' + message + '</span></div>', callback);
}

function alert_toast(message, type = 'success') 
{
	const Toast = Swal.mixin({
		toast: true,
		position: 'top-end',
		showConfirmButton: false,
		timer: 2500,
		timerProgressBar: true,
		iconColor: 'white',
		customClass: {
			popup: 'bg-success text-light toast p-2'
		},
		didOpen: (toast) => {
			toast.addEventListener('mouseenter', Swal.stopTimer)
			toast.addEventListener('mouseleave', Swal.resumeTimer)
		}
	})
	Toast.fire({
		html: '<div class="toast-content"><i class="far fa-check-circle me-2"></i> ' + message + '</div>'
	})
}
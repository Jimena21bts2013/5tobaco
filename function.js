//ejemplo 
const nameInput = document.getElementById('nameInput');
const colorPicker = document.getElementById('colorPicker');
const banner = document.querySelector('.banner');
const displayName = document.getElementById('displayName');


//actualizar el nombre a ingresar 
nameInput.addEventListener('input',(e) =>{
	displayName.textContent = e.target.value || "escribe tu nombre aqui"   
});

//actualizar color de fondo
colorPicker.addEventListener('input', (e) => {
	banner.style.backgroundColor = e.target.value
});

const displayJob = document.querySelector('.card p');

jobInput.addEventListener('input', (e) => { 
    displayJob.textContent = e.target.value || "Desarrollador Web";
});

const fontPicker = document.getElementById('fontPicker');
const card = document.getElementById('profileCard');
fontPicker.addEventListener('change',(e)=>{
	card.style.fontFamily=e.target.value;

});

const darkModeBtn = document.getElementById('darkModeBtn');

	
	darkModeBtn.addEventListener('click',()=> {
		card.classList.toggle('dark-mode');
		
	});
 	

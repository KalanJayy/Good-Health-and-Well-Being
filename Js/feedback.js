document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form');
    
    form.addEventListener('submit', function(event) {
        // Prevent form submission initially
        event.preventDefault();
        
        // Reset any previous error messages
        clearErrors();
        
        // Check if all validations pass
        if (validateForm()) {
            // If all validations pass, submit the form
            form.submit();
        }
    });
    
    function validateForm() {
        let isValid = true;
        
        // Validate Name (required)
        const name = document.getElementById('name');
        if (!name.value.trim()) {
            displayError(name, 'Name is required');
            isValid = false;
        }
        
        // Validate Email (required and format)
        const email = document.getElementById('email');
        if (!email.value.trim()) {
            displayError(email, 'Email is required');
            isValid = false;
        } else if (!isValidEmail(email.value)) {
            displayError(email, 'Please enter a valid email address');
            isValid = false;
        }
        
        // Validate Telephone (required and format)
        const tel = document.getElementById('tel');
        if (!tel.value.trim()) {
            displayError(tel, 'Telephone number is required');
            isValid = false;
        } else if (!isValidPhone(tel.value)) {
            displayError(tel, 'Please enter a valid telephone number');
            isValid = false;
        }
        
        // Validate radio button selections for required questions
        // First time visiting
        if (!isRadioSelected('first_time')) {
            displayGroupError('first_time', 'Please select an option');
            isValid = false;
        }
        
        // Informative website
        if (!isRadioSelected('informative')) {
            displayGroupError('informative', 'Please select an option');
            isValid = false;
        }
        
        // Satisfaction rating
        if (!isRadioSelected('satisfaction')) {
            displayGroupError('satisfaction', 'Please select a rating');
            isValid = false;
        }
        
        // Recommend services
        if (!isRadioSelected('recommend')) {
            displayGroupError('recommend', 'Please select an option');
            isValid = false;
        }
        
        return isValid;
    }
    
    // Email validation using regex
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Phone validation - accepts formats like 011 1234567, 011-123-4567
    function isValidPhone(phone) {
        const phoneRegex = /^[0-9]{3}[\s-]?[0-9]{3}[\s-]?[0-9]{4}$/;
        return phoneRegex.test(phone);
    }
    
    // Check if any radio button in a group is selected
    function isRadioSelected(name) {
        return document.querySelector(`input[name="${name}"]:checked`) !== null;
    }
    
    // Display error message for an input field
    function displayError(inputElement, message) {
        const errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        errorElement.innerText = message;
        errorElement.style.color = 'red';
        errorElement.style.fontSize = '12px';
        errorElement.style.marginTop = '5px';
        
        inputElement.style.borderColor = 'red';
        inputElement.parentNode.insertBefore(errorElement, inputElement.nextSibling);
    }
    
    // Display error for radio button groups
    function displayGroupError(name, message) {
        const radioGroup = document.querySelector(`input[name="${name}"]`).closest('.radio-group');
        if (radioGroup) {
            const errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            errorElement.innerText = message;
            errorElement.style.color = 'red';
            errorElement.style.fontSize = '12px';
            errorElement.style.marginTop = '5px';
            
            radioGroup.appendChild(errorElement);
        } else {
            // For satisfaction rating which might not be in a .radio-group
            const ratingDiv = document.querySelector('.rating');
            if (name === 'satisfaction' && ratingDiv) {
                const errorElement = document.createElement('div');
                errorElement.className = 'error-message';
                errorElement.innerText = message;
                errorElement.style.color = 'red';
                errorElement.style.fontSize = '12px';
                errorElement.style.marginTop = '5px';
                
                ratingDiv.appendChild(errorElement);
            }
        }
    }
    
    // Clear all error messages
    function clearErrors() {
        // Remove all error messages
        const errorMessages = document.querySelectorAll('.error-message');
        errorMessages.forEach(function(error) {
            error.remove();
        });
        
        // Reset border colors
        const inputs = document.querySelectorAll('input, textarea, select');
        inputs.forEach(function(input) {
            input.style.borderColor = '';
        });
    }
    
    // Add real-time validation feedback
    const inputFields = document.querySelectorAll('input, textarea, select');
    inputFields.forEach(function(field) {
        field.addEventListener('blur', function() {
            // Clear previous error for this field
            const previousError = field.nextElementSibling;
            if (previousError && previousError.className === 'error-message') {
                previousError.remove();
            }
            field.style.borderColor = '';
            
            // Validate field
            if (field.id === 'name' && !field.value.trim()) {
                displayError(field, 'Name is required');
            } else if (field.id === 'email') {
                if (!field.value.trim()) {
                    displayError(field, 'Email is required');
                } else if (!isValidEmail(field.value)) {
                    displayError(field, 'Please enter a valid email address');
                }
            } else if (field.id === 'tel') {
                if (!field.value.trim()) {
                    displayError(field, 'Telephone number is required');
                } else if (!isValidPhone(field.value)) {
                    displayError(field, 'Please enter a valid telephone number');
                }
            }
        });
    });
});

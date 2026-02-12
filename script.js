        var screen = document.getElementById('display');
        let currentInput = '0';
        let previousInput = '';
        let operator = null;
        let flag = false;
        var result = 0;




        // let shouldResetDisplay = false;


        function appendNumber(num) {
            
            if (flag === true) {
                document.getElementById('display').innerText = '';
                document.getElementById('sub-screen').innerText = '';
                flag = false;
            }
                screen = document.getElementById('display');
                if (screen.innerText === '0' ) {
                    screen.innerText = num;
                }else {
                    if (num === '.') {
                        if (screen.innerText.includes('.')){
                            
                        } else {
                            screen.innerText += num;
                        }                   
                    } else {
                        screen.innerText += num;
                    }
                }
        }

        function appendOperator(op) {
                previousInput = document.getElementById('display').innerText;
                document.getElementById('sub-screen').innerText = document.getElementById('sub-screen').innerText+ previousInput + op;
                // document.getElementById('display').innerText = previousInput;  
                currentInput = previousInput;
                document.getElementById('display').innerText = '';

                if (result === 0) {
                        result =  parseFloat(currentInput);
                    }else {
                        prevOperator();
                        document.getElementById('result').innerText = result;
                }
                    operator = op;
        }   






        function calculate() {
          
        
            currentInput = document.getElementById('display').innerText;
            // document.getElementById('sub-screen').innerText = document.getElementById('sub-screen').innerText+ currentInput + '=';
            if (operator == '+') {
                result = parseFloat(result) + parseFloat(currentInput);
                document.getElementById('result').innerText = result;
                
                // alert(result);
                // document.getElementById('display').innerHTML = result;
            }

            if (operator == '-') {
                if (result == 0) {
                    result =  parseFloat(currentInput);
                }else {
                    result = parseFloat(result) - parseFloat(currentInput);
                }
                document.getElementById('result').innerText = result;
                // document.getElementById('display').innerHTML = result;
            }

            if (operator == '*') {
                result = parseFloat(result) * parseFloat(currentInput);
                // document.getElementById('display').innerHTML = result;
            }
            if (operator == '/') {
                result = parseFloat(result) / parseFloat(currentInput);
                // document.getElementById('display').innerHTML = result;
            }


            previousInput = document.getElementById('display').innerText;
            document.getElementById('display').innerText = result;
            document.getElementById('sub-screen').innerText = document.getElementById('sub-screen').innerText + previousInput + '=';
            // document.getElementById('sub-screen').innerHTML = '';
            flag = true;
            result = 0;
            operator = null;
        }


        function clearDisplay() {
            currentInput = '0';
            previousInput = '';
            operator = null;
            screen.innerText = '0';
            document.getElementById('sub-screen').innerText = '';
        }

        function deleteLast() {
            if (flag === true) {
                document.getElementById('display').innerText = '0';
                document.getElementById('sub-screen').innerText = '';
                flag = false;
            } else {
                if (document.getElementById('display').innerText.length ==1){
                    document.getElementById('display').innerText = '0';
                } else {
                    let len = document.getElementById('display').innerText.length;
                    screen.innerText = screen.innerText.slice(0,-1);
                }
            }
        //    alert(document.getElementById('display').innerText.length);
        }


        function prevOperator() {
                if (operator == null) {
                    result = parseFloat(currentInput);
                }
                if (operator == '-') {
                    result = parseFloat(result) - parseFloat(currentInput);
                }
                if (operator == '+') {
                    result = parseFloat(result) + parseFloat(currentInput);
                }
                if (operator == '*') {
                    result = parseFloat(result) * parseFloat(currentInput);
                }
                if (operator == '/') {
                    result = parseFloat(result) / parseFloat(currentInput);
                }
        }






        //  if (currentInput.length > 1) {
        //         currentInput = currentInput.slice(0, -1);
        //     } else {
        //         currentInput = '0';
        //     }
        //     updateDisplay();
let result = document.getElementById("result");

    function appendValue(val) {
      result.value += val;
    }

    function clearResult() {
      result.value = "";
    }

    function deleteLast() {
      result.value = result.value.slice(0, -1);
    }

    function calculate() {
      try {
        result.value = eval(result.value);
      } catch (e) {
        result.value = "Error";
      }
    }
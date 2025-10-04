document.addEventListener('DOMContentLoaded', function () {

    const textboxes = [
        document.getElementById('ten'),
        document.getElementById('diaChi'),
        document.getElementById('tinhThanh'),
        document.getElementById('quanHuyen'),
        document.getElementById('phuongXa')
    ];
    const sdt = document.getElementById('soDienThoai');

   
    function checkEmpty(textbox) {
        const errorElement = document.getElementById(textbox.id + 'Error');
        if (textbox.value.trim() === '') {
            errorElement.textContent = textbox.getAttribute('data-error-msg');
            return false;
        } else {
            errorElement.textContent = '';
            return true;
        }
    }

    
    function checkPhoneNumber() {
        const errorElement = document.getElementById('soDienThoaiError');
        if (sdt.value.length < 10 || isNaN(sdt.value)) { 
            errorElement.textContent = 'Số điện thoại phải từ 10 ký số trở lên.';
            return false;
        } else {
            errorElement.textContent = '';
            return true;
        }
    }

   
    textboxes.forEach(tb => tb.addEventListener('blur', () => checkEmpty(tb))); 
    sdt.addEventListener('blur', checkPhoneNumber);

    
    function showDeliveryLocation(message) {
        alert(message);
    }

    document.getElementById('btnVanPhong').addEventListener('click', () => showDeliveryLocation('Bạn chọn giao hàng tại văn phòng')); // [cite: 20]
    document.getElementById('btnNhaRieng').addEventListener('click', () => showDeliveryLocation('Bạn chọn giao hàng tại nhà riêng')); // [cite: 21]


   
    document.getElementById('btnLuu').addEventListener('click', function () {
        let isAllValid = true;

       
        textboxes.forEach(function (tb) {
            if (!checkEmpty(tb)) {
                isAllValid = false;
            }
        });

        
        if (!checkPhoneNumber()) {
            isAllValid = false;
        }

        if (!isAllValid) {
            alert('Thông tin nhập không hợp lệ'); 
        } else {
            alert('Lưu thông tin thành công'); 
        }
    });
});
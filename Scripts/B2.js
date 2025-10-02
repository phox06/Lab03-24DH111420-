document.addEventListener('DOMContentLoaded', function () {
    // Lấy các element cần dùng
    const textboxes = [
        document.getElementById('ten'),
        document.getElementById('diaChi'),
        document.getElementById('tinhThanh'),
        document.getElementById('quanHuyen'),
        document.getElementById('phuongXa')
    ];
    const sdt = document.getElementById('soDienThoai');

    // 1. Hàm kiểm tra rỗng dùng chung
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

    // 2. Hàm kiểm tra số điện thoại
    function checkPhoneNumber() {
        const errorElement = document.getElementById('soDienThoaiError');
        if (sdt.value.length < 10 || isNaN(sdt.value)) { // [cite: 19]
            errorElement.textContent = 'Số điện thoại phải từ 10 ký số trở lên.';
            return false;
        } else {
            errorElement.textContent = '';
            return true;
        }
    }

    // Gán sự kiện onblur để kiểm tra ngay khi người dùng rời khỏi ô input
    textboxes.forEach(tb => tb.addEventListener('blur', () => checkEmpty(tb))); // [cite: 17, 18]
    sdt.addEventListener('blur', checkPhoneNumber);

    // 3. Hàm dùng chung cho 2 nút button
    function showDeliveryLocation(message) {
        alert(message);
    }

    document.getElementById('btnVanPhong').addEventListener('click', () => showDeliveryLocation('Bạn chọn giao hàng tại văn phòng')); // [cite: 20]
    document.getElementById('btnNhaRieng').addEventListener('click', () => showDeliveryLocation('Bạn chọn giao hàng tại nhà riêng')); // [cite: 21]


    // 4. Xử lý khi nhấn nút Lưu
    document.getElementById('btnLuu').addEventListener('click', function () {
        let isAllValid = true;

        // Kiểm tra tất cả các textbox
        textboxes.forEach(function (tb) {
            if (!checkEmpty(tb)) {
                isAllValid = false;
            }
        });

        // Kiểm tra số điện thoại
        if (!checkPhoneNumber()) {
            isAllValid = false;
        }

        if (!isAllValid) {
            alert('Thông tin nhập không hợp lệ'); // [cite: 22]
        } else {
            alert('Lưu thông tin thành công'); // [cite: 22]
        }
    });
});
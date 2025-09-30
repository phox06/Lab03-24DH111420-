document.addEventListener('DOMContentLoaded', function () {
    const chuyenNganhSelect = document.getElementById('chuyenNganh');
    const soTruongInput = document.getElementById('soTruong');
    const btnDangKy = document.getElementById('btnDangKy');

    // Hàm cập nhật sở trường dựa trên chuyên ngành
    function updateSoTruong() {
        const selectedNganh = chuyenNganhSelect.value;
        if (selectedNganh === 'Hệ thống') {
            soTruongInput.value = 'Phân tích & Thiết kế'; // [cite: 10]
        } else if (selectedNganh === 'Phần mềm') {
            soTruongInput.value = 'Lập trình'; // [cite: 11]
        } else if (selectedNganh === 'Mạng máy tính') {
            soTruongInput.value = 'Quản lý mạng'; // [cite: 12]
        }
    }

    // Gán sự kiện cho dropdown chuyên ngành
    chuyenNganhSelect.addEventListener('change', updateSoTruong);

    // Gọi lần đầu để hiển thị sở trường mặc định
    updateSoTruong();

    // Xử lý khi nhấn nút Đăng ký
    btnDangKy.addEventListener('click', function () {
        let isValid = true;

        // Xóa các thông báo lỗi cũ
        document.getElementById('maSVError').textContent = '';
        document.getElementById('hoTenError').textContent = '';
        document.getElementById('tuoiError').textContent = '';
        document.getElementById('ngoaiNguResult').textContent = '';
        document.getElementById('generalError').textContent = '';


        // 1. Kiểm tra Mã sinh viên
        const maSV = document.getElementById('maSV').value;
        if (maSV.length !== 10) { // [cite: 6]
            document.getElementById('maSVError').textContent = 'Mã sinh viên gồm 10 ký tự';
            isValid = false;
        }

        // 2. Kiểm tra Họ và tên
        const hoTen = document.getElementById('hoTen').value;
        if (hoTen.trim() === '' || hoTen.length > 30) { // [cite: 7]
            document.getElementById('hoTenError').textContent = 'Họ tên không rỗng và < 30 ký tự';
            isValid = false;
        }

        // 3. Kiểm tra Tuổi
        const tuoi = document.getElementById('tuoi').value;
        if (isNaN(tuoi) || parseInt(tuoi) < 18) { // [cite: 8]
            document.getElementById('tuoiError').textContent = 'Tuổi phải 18 trở lên';
            isValid = false;
        }

        // 4. Hiển thị ngoại ngữ đã chọn
        const ngoaiNguCheckboxes = document.querySelectorAll('input[name="ngoaiNgu"]:checked');
        let selectedNgoaiNgu = [];
        ngoaiNguCheckboxes.forEach(function (checkbox) {
            selectedNgoaiNgu.push(checkbox.value);
        });
        document.getElementById('ngoaiNguResult').textContent = selectedNgoaiNgu.join(' và ');

        // 5. Xuất thông báo cuối cùng
        if (!isValid) {
            document.getElementById('generalError').textContent = 'Bạn phải nhập lại cho đúng'; // [cite: 13]
        } else {
            alert('Bạn đã đăng ký thành công'); // [cite: 14]
            document.getElementById('generalError').textContent = 'Bạn đã đăng ký thành công';
            document.getElementById('generalError').style.color = 'green';
        }
    });
});
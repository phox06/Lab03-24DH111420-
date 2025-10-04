document.addEventListener('DOMContentLoaded', function () {
    const chuyenNganhSelect = document.getElementById('chuyenNganh');
    const soTruongInput = document.getElementById('soTruong');
    const btnDangKy = document.getElementById('btnDangKy');

    
    function updateSoTruong() {
        const selectedNganh = chuyenNganhSelect.value;
        if (selectedNganh === 'Hệ thống') {
            soTruongInput.value = 'Phân tích & Thiết kế'; 
        } else if (selectedNganh === 'Phần mềm') {
            soTruongInput.value = 'Lập trình';
        } else if (selectedNganh === 'Mạng máy tính') {
            soTruongInput.value = 'Quản lý mạng'; 
        }
    }

  
    chuyenNganhSelect.addEventListener('change', updateSoTruong);

   
    updateSoTruong();

   
    btnDangKy.addEventListener('click', function () {
        let isValid = true;

       
        document.getElementById('maSVError').textContent = '';
        document.getElementById('hoTenError').textContent = '';
        document.getElementById('tuoiError').textContent = '';
        document.getElementById('ngoaiNguResult').textContent = '';
        document.getElementById('generalError').textContent = '';



        const maSV = document.getElementById('maSV').value;
        if (maSV.length !== 10) { 
            document.getElementById('maSVError').textContent = 'Mã sinh viên gồm 10 ký tự';
            isValid = false;
        }

    
        const hoTen = document.getElementById('hoTen').value;
        if (hoTen.trim() === '' || hoTen.length > 30) {
            document.getElementById('hoTenError').textContent = 'Họ tên không rỗng và < 30 ký tự';
            isValid = false;
        }

        const tuoi = document.getElementById('tuoi').value;
        if (isNaN(tuoi) || parseInt(tuoi) < 18) {
            document.getElementById('tuoiError').textContent = 'Tuổi phải 18 trở lên';
            isValid = false;
        }

        const ngoaiNguCheckboxes = document.querySelectorAll('input[name="ngoaiNgu"]:checked');
        let selectedNgoaiNgu = [];
        ngoaiNguCheckboxes.forEach(function (checkbox) {
            selectedNgoaiNgu.push(checkbox.value);
        });
        document.getElementById('ngoaiNguResult').textContent = selectedNgoaiNgu.join(' và ');

        if (!isValid) {
            document.getElementById('generalError').textContent = 'Vui lòng nhập lại'; 
        } else {
            alert('Bạn đã đăng ký thành công'); 
            document.getElementById('generalError').textContent = 'Bạn đã đăng ký thành công';
            document.getElementById('generalError').style.color = 'green';
        }
    });
});
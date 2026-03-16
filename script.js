function calculate() {
    //获取输入值
    const shellType = document.getElementById('shellType').value;
    let k;
    if(shellType === 'steel') {
        k = parseFloat(document.getElementById("KFactor").value);
    }
    else {
        k = parseFloat(shellType);
    }

    const caliber = parseFloat(document.getElementById("caliber").value); //mm
    const mass = parseFloat(document.getElementById("mass").value); //kg
    const velocity = parseFloat(document.getElementById("velocity").value); //m/s
    const angle = parseFloat(document.getElementById("angle").value); //degrees

    //基本验证
    if (isNaN(k) || isNaN(caliber) || isNaN(mass) || isNaN(velocity) || isNaN(angle) || caliber <= 0 || mass <= 0 || velocity <= 0 || angle < 0 || angle > 90) {
        alert("请输入有效的数值！");
        return;
    }

    //1. 计算动能
    const energy = 0.5 * mass * velocity * velocity; //焦耳

    //2. 单位转换：从mm到dm
    const dDm = caliber / 100;

    //3. 德马尔公式计算垂直穿深
    const bDm = (K * Math.pow(energy, 0.715)) / Math.pow(dDm, 1.07);

    //4. 换回mm
    let penetration = bDm * 100;

    //5. 考虑入射角的影响：垂穿/cos(angle)
    if (angle > 0) {
        const angleRad = angle * Math.PI / 180; //转换为弧度
        penetration /= Math.cos(angleRad);
    }

    //显示结果
    document.getElementById("result").innerText = Math.round(penetration);

    //可选：TNT当量暂时忽略，可以显示
    const tnt = document.getElementById("tnt").value;
    if (tnt) {
        console.log("TNT当量输入已忽略，暂不计算。");
    }
}

//处理自定义K值输入选项显示/隐藏
document.getElementById('shellType').addEventListener('change', function(e) {
    const customGroup = document.getElementById('customKGroup');
    customGroup.style.display = e.target.value === 'custom' ? 'flex' : 'none';
});

//初始化：如果默认选中custom，显示输入框
window.addEventListener('load', function() {
    const event = new Event('change');
    document.getElementById('shellType').dispatchEvent(event);
});
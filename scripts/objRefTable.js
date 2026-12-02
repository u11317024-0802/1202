const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Plugins.List,
		C3.Plugins.Button,
		C3.Plugins.Text,
		C3.Plugins.List.Cnds.OnClicked,
		C3.Plugins.Sprite.Acts.SetAnimFrame,
		C3.Plugins.List.Exps.SelectedIndex,
		C3.Plugins.Button.Cnds.OnClicked,
		C3.Plugins.Text.Acts.SetText,
		C3.Plugins.Sprite.Cnds.CompareFrame
	];
};
self.C3_JsPropNameTable = [
	{Sprite2: 0},
	{List_num: 0},
	{List_num2: 0},
	{List_num3: 0},
	{Sprite: 0},
	{按鈕: 0},
	{文字: 0},
	{Variable1: 0}
];

self.InstanceType = {
	Sprite2: class extends self.ISpriteInstance {},
	List_num: class extends self.IListInstance {},
	List_num2: class extends self.IListInstance {},
	List_num3: class extends self.IListInstance {},
	Sprite: class extends self.ISpriteInstance {},
	按鈕: class extends self.IButtonInstance {},
	文字: class extends self.ITextInstance {}
}